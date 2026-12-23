import json
import os
import modal
from knowledge_base import PROFILE_CONTEXT, PROJECT_CONTEXTS

app = modal.App("ahmad-portfolio-trainer")
volume = modal.Volume.from_name("ahmad-lora-vol", create_if_missing=True)

train_image = (
    modal.Image.debian_slim(python_version="3.11")
    .pip_install(
        "torch>=2.3.0",
        "transformers>=4.45.0",
        "datasets>=2.20.0",
        "peft>=0.12.0",
        "trl>=0.11.0",
        "bitsandbytes>=0.43.0",
        "accelerate>=0.34.0",
        "openai>=1.50.0",
    )
    .add_local_python_source("knowledge_base")
)

BASE_MODEL = "Qwen/Qwen2.5-3B-Instruct"
DATA_PATH = "/vol/distill_train.jsonl"
ADAPTER_DIR = "/vol/ahmad-3b-qlora"


@app.function(
    image=train_image,
    volumes={"/vol": volume},
    secrets=[modal.Secret.from_name("portfolio-secrets")],
    timeout=1800,
)
def generate_distillation_dataset():
    from openai import OpenAI

    client = OpenAI(
        api_key=os.environ["MODAL_API_KEY"],
        base_url="https://api.modal.com/v1",
    )

    public_projects = {
        k: v for k, v in PROJECT_CONTEXTS.items() if not v.get("private_client")
    }

    topics = [
        ("General Profile & Experience", PROFILE_CONTEXT),
        *[
            (f"Project: {v['title']}", v["context"])
            for v in public_projects.values()
        ],
    ]

    records = []
    for title, context in topics:
        prompt = (
            f"Generate 12 diverse, realistic recruiter and client Q&A pairs about:\n{title}\n\n"
            f"Facts:\n{context}\n\n"
            "Return strict JSON array of objects with keys 'instruction' and 'output'. "
            "Do not invent metrics or private client source details."
        )
        resp = client.chat.completions.create(
            model="deepseek-ai/DeepSeek-V4.1-Flash",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.4,
            max_tokens=2000,
        )
        raw = resp.choices[0].message.content or "[]"
        start = raw.find("[")
        end = raw.rfind("]") + 1
        if start != -1 and end > start:
            try:
                items = json.loads(raw[start:end])
                for item in items:
                    if "instruction" in item and "output" in item:
                        records.append(item)
            except json.JSONDecodeError:
                continue

    with open(DATA_PATH, "w", encoding="utf-8") as f:
        for row in records:
            f.write(json.dumps(row, ensure_ascii=False) + "\n")

    volume.commit()
    return {"generated_examples": len(records), "path": DATA_PATH}


@app.function(
    image=train_image,
    gpu="L4",
    volumes={"/vol": volume},
    timeout=3600,
)
def finetune_student():
    import torch
    from datasets import load_dataset
    from peft import LoraConfig, get_peft_model, prepare_model_for_kbit_training
    from transformers import AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig, TrainingArguments
    from trl import SFTTrainer

    dataset = load_dataset("json", data_files=DATA_PATH, split="train")

    def format_row(example):
        return {
            "text": (
                f"<|im_start|>system\nYou are Muhammad Ahmad Butt's formal portfolio assistant.<|im_end|>\n"
                f"<|im_start|>user\n{example['instruction']}<|im_end|>\n"
                f"<|im_start|>assistant\n{example['output']}<|im_end|>"
            )
        }

    dataset = dataset.map(format_row)

    bnb_config = BitsAndBytesConfig(
        load_in_4bit=True,
        bnb_4bit_quant_type="nf4",
        bnb_4bit_compute_dtype=torch.bfloat16,
        bnb_4bit_use_double_quant=True,
    )

    tokenizer = AutoTokenizer.from_pretrained(BASE_MODEL)
    tokenizer.pad_token = tokenizer.eos_token

    model = AutoModelForCausalLM.from_pretrained(
        BASE_MODEL,
        quantization_config=bnb_config,
        device_map="auto",
    )
    model = prepare_model_for_kbit_training(model)

    lora_config = LoraConfig(
        r=16,
        lora_alpha=32,
        lora_dropout=0.05,
        bias="none",
        task_type="CAUSAL_LM",
        target_modules=["q_proj", "k_proj", "v_proj", "o_proj", "gate_proj", "up_proj", "down_proj"],
    )
    model = get_peft_model(model, lora_config)

    args = TrainingArguments(
        output_dir="/tmp/qlora-out",
        per_device_train_batch_size=4,
        gradient_accumulation_steps=4,
        num_train_epochs=3,
        learning_rate=2e-4,
        bf16=True,
        logging_steps=10,
        save_strategy="no",
        report_to="none",
    )

    trainer = SFTTrainer(
        model=model,
        train_dataset=dataset,
        dataset_text_field="text",
        tokenizer=tokenizer,
        args=args,
        max_seq_length=1024,
    )
    trainer.train()

    model.save_pretrained(ADAPTER_DIR)
    tokenizer.save_pretrained(ADAPTER_DIR)
    volume.commit()
    return {"status": "complete", "adapter_dir": ADAPTER_DIR}


@app.local_entrypoint()
def main():
    ds_info = generate_distillation_dataset.remote()
    print("Distillation dataset:", ds_info)
    ft_info = finetune_student.remote()
    print("QLoRA fine-tune:", ft_info)
