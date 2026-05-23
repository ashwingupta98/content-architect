"""LLM service wrapper around emergentintegrations + Claude Sonnet 4.5."""
import os
import uuid
import logging
from typing import Optional

from emergentintegrations.llm.chat import LlmChat, UserMessage

logger = logging.getLogger(__name__)

MODEL_PROVIDER = "anthropic"
MODEL_NAME = "claude-sonnet-4-5-20250929"


async def generate(system_prompt: str, user_prompt: str, max_tokens: int = 4000, session_id: Optional[str] = None) -> str:
    """Call Claude Sonnet 4.5 via Emergent Universal LLM Key."""
    api_key = os.environ.get("EMERGENT_LLM_KEY")
    if not api_key:
        raise RuntimeError("EMERGENT_LLM_KEY missing from environment.")

    sid = session_id or f"gen-{uuid.uuid4()}"
    chat = (
        LlmChat(
            api_key=api_key,
            session_id=sid,
            system_message=system_prompt,
        )
        .with_model(MODEL_PROVIDER, MODEL_NAME)
        .with_params(max_tokens=max_tokens)
    )
    msg = UserMessage(text=user_prompt)
    try:
        response = await chat.send_message(msg)
        if response is None:
            raise RuntimeError("LLM returned an empty response.")
        return response if isinstance(response, str) else str(response)
    except Exception:
        logger.exception("LLM generate failed")
        raise
