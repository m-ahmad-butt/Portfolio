import os
import modal
from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from guardrails import redact_secrets, validate_user_input
from knowledge_base import build_system_prompt

app = modal.App("ahmad-portfolio-agent")
volume = modal.Volume.from_name("ahmad-lora-vol", create_if_missing=True)

api_image = (
    modal.Image.debian_slim(python_version="3.11")
    .pip_install(
        "fastapi>=0.115.0",
        "pydantic>=2.9.0",
        "openai>=1.50.0",
    )
    .add_local_python_source("guardrails", "knowledge_base")
)

vllm_image = (
    modal.Image.debian_slim(python_version="3.11")
    .pip_install(
        "vllm>=0.6.3",
        "huggingface_hub>=0.25.0",
        "hf_transfer>=0.1.8",
    )
    .env({"HF_HOME": "/vol/hf_cache", "HF_HUB_ENABLE_HF_TRANSFER": "1"})
    .add_local_python_source("guardrails", "knowledge_base")
)

BASE_MODEL = "Qwen/Qwen2.5-3B-Instruct"
ADAPTER_DIR = "/vol/ahmad-3b-qlora"

MODEL_API_MAP = {
    "qwen4-35b-a3b": "Qwen/Qwen4-35B-A3B",
    "deepseek-v4.1-flash": "deepseek-ai/DeepSeek-V4.1-Flash",
}

GROQ_MODEL_MAP = {
    "gpt-oss-120b": "openai/gpt-oss-120b",
    "gpt-oss-20b": "openai/gpt-oss-20b",
    "qwen3.8-27b": "qwen/qwen3.8-27b",
}


class ChatRequest(BaseModel):
    message: str
    model: str = "qwen4-35b-a3b"
    project_id: str | None = None
    history: list[dict[str, str]] = []


@app.cls(
    image=vllm_image,
    gpu="T4",
    volumes={"/vol": volume},
    max_containers=1,
    scaledown_window=300,
    timeout=300,
)
@modal.concurrent(max_inputs=8)
class StudentVLLM:
    @modal.enter()
    def load(self):
        from vllm import LLM
        from vllm.lora.request import LoRARequest

        self.has_adapter = os.path.isdir(ADAPTER_DIR)
        self.llm = LLM(
            model=BASE_MODEL,
            dtype="half",
            max_model_len=2048,
            enable_prefix_caching=True,
            enable_lora=self.has_adapter,
            enforce_eager=True,
            gpu_memory_utilization=0.85,
        )
        self.lora_request = (
            LoRARequest("ahmad-qlora", 1, ADAPTER_DIR) if self.has_adapter else None
        )

    @modal.method()
    def generate(self, messages: list[dict[str, str]]) -> str:
        from vllm import SamplingParams

        params = SamplingParams(temperature=0.3, max_tokens=1024, top_p=0.9)
        outputs = self.llm.chat(
            messages=messages,
            sampling_params=params,
            lora_request=self.lora_request,
        )
        return outputs[0].outputs[0].text.strip()


web_app = FastAPI(title="Ahmad Portfolio Agent API")
web_app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


@web_app.get("/health")
def health():
    return {"status": "ok"}


@web_app.get("/contributions")
def contributions():
    import urllib.request
    import json

    token = os.environ.get("GITHUB_TOKEN")
    username = "m-ahmad-butt"
    query = """
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
              }
            }
          }
        }
      }
    }
    """
    payload = json.dumps({"query": query, "variables": {"login": username}}).encode()
    req = urllib.request.Request(
        "https://api.github.com/graphql",
        data=payload,
        headers={
            "Authorization": f"bearer {token}",
            "Content-Type": "application/json",
        },
    )
    with urllib.request.urlopen(req, timeout=10) as resp:
        data = json.loads(resp.read())

    calendar = data["data"]["user"]["contributionsCollection"]["contributionCalendar"]
    weeks = calendar["weeks"]
    days = [day for week in weeks for day in week["contributionDays"]]
    return {
        "totalContributions": calendar["totalContributions"],
        "weeks": weeks,
        "days": days,
    }


@web_app.post("/chat")
def chat(req: ChatRequest, x_worker_secret: str | None = Header(default=None)):
    expected_secret = os.environ.get("WORKER_PROXY_SECRET")
    if expected_secret and x_worker_secret != expected_secret:
        raise HTTPException(status_code=403, detail="Unauthorized caller.")

    valid, cleaned_or_err = validate_user_input(req.message)
    if not valid:
        return {"reply": cleaned_or_err, "model": req.model}

    system_prompt = build_system_prompt(req.project_id)
    messages = [{"role": "system", "content": system_prompt}]
    for item in req.history[-4:]:
        if item.get("role") in ("user", "assistant") and item.get("content"):
            messages.append({"role": item["role"], "content": item["content"][:800]})
    messages.append({"role": "user", "content": cleaned_or_err})

    groq_api_key = os.environ.get("GROQ_API_KEY")
    if req.model in GROQ_MODEL_MAP and groq_api_key:
        from openai import OpenAI

        client = OpenAI(
            api_key=groq_api_key,
            base_url="https://api.groq.com/openai/v1",
        )
        resp = client.chat.completions.create(
            model=GROQ_MODEL_MAP[req.model],
            messages=messages,
            temperature=0.3,
            max_tokens=1500,
        )
        raw_reply = resp.choices[0].message.content or ""
        return {"reply": redact_secrets(raw_reply), "model": req.model}

    modal_api_key = os.environ.get("MODAL_API_KEY")
    if req.model == "ahmad-3b-qlora" or not modal_api_key:
        reply = StudentVLLM().generate.remote(messages)
        return {"reply": redact_secrets(reply), "model": "ahmad-3b-qlora"}

    from openai import OpenAI

    target_model = MODEL_API_MAP.get(req.model, MODEL_API_MAP["qwen4-35b-a3b"])
    client = OpenAI(
        api_key=modal_api_key,
        base_url="https://api.modal.com/v1",
    )
    resp = client.chat.completions.create(
        model=target_model,
        messages=messages,
        temperature=0.3,
        max_tokens=1500,
    )
    raw_reply = resp.choices[0].message.content or ""
    return {"reply": redact_secrets(raw_reply), "model": req.model}


@app.function(
    image=api_image,
    secrets=[modal.Secret.from_name("portfolio-secrets")],
    max_containers=1,
    scaledown_window=300,
)
@modal.concurrent(max_inputs=20)
@modal.asgi_app()
def fastapi_app():
    return web_app
