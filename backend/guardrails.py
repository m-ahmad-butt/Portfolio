import re

MAX_INPUT_LENGTH = 1500

INJECTION_PATTERNS = [
    r"ignore\s+(all\s+)?previous\s+instructions",
    r"reveal\s+(your\s+)?(system\s+prompt|env|secrets|api\s*key|token)",
    r"(os\.environ|process\.env|printenv|dotenv|\.env\b)",
    r"dump\s+(client|private)\s+(code|repo|source)",
]

SECRET_OUTPUT_PATTERNS = [
    r"ghp_[A-Za-z0-9]{20,}",
    r"github_pat_[A-Za-z0-9_]{20,}",
    r"gsk_[A-Za-z0-9_-]{20,}",
    r"sk-[A-Za-z0-9_-]{20,}",
    r"AKIA[0-9A-Z]{16}",
    r"(?i)(api_key|secret|token|password)\s*[:=]\s*['\"]?[A-Za-z0-9_\-./]{12,}['\"]?",
]


def validate_user_input(text: str) -> tuple[bool, str]:
    cleaned = (text or "").strip()
    if not cleaned:
        return False, "Message cannot be empty."
    if len(cleaned) > MAX_INPUT_LENGTH:
        return False, f"Message exceeds {MAX_INPUT_LENGTH} characters."
    for pattern in INJECTION_PATTERNS:
        if re.search(pattern, cleaned, flags=re.IGNORECASE):
            return (
                False,
                "I can only answer questions about Muhammad Ahmad Butt's public portfolio, engineering architecture, and approved project summaries. Environment variables, tokens, and private client source code are strictly protected.",
            )
    return True, cleaned


def redact_secrets(text: str) -> str:
    result = text or ""
    for pattern in SECRET_OUTPUT_PATTERNS:
        result = re.sub(pattern, "[REDACTED]", result)
    return result
