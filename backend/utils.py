"""Utility helpers: parsing model output, MongoDB doc serialization."""
import re
from datetime import datetime, timezone
from typing import Any, Dict, Optional, Tuple

CALENDAR_RE = re.compile(r"^## Content Calendar\s*$", re.MULTILINE)


def split_calendar(body_md: str) -> Tuple[str, Optional[Dict[str, str]]]:
    """Split the markdown body into (main_body, calendar_dict).

    Returns the original body if no calendar block is found.
    """
    m = CALENDAR_RE.search(body_md)
    if not m:
        return body_md, None

    main = body_md[: m.start()].rstrip()
    calendar_section = body_md[m.start():]
    parsed = _parse_calendar(calendar_section)
    return main, parsed


def _parse_calendar(section: str) -> Dict[str, str]:
    out: Dict[str, str] = {"raw": section.strip()}
    for line in section.splitlines():
        line = line.strip()
        if not line.startswith("-"):
            continue
        # patterns like:  - **Title:** Some Title
        m = re.match(r"-\s*\*\*([^*]+):\*\*\s*(.+)$", line)
        if m:
            key = m.group(1).strip().lower().replace(" ", "_").replace("/", "_")
            val = m.group(2).strip()
            out[key] = val
    return out


def extract_title(body_md: str, fallback: str = "Untitled") -> str:
    """Extract a sensible title from a markdown body — the first H1 or H2 line, else fallback."""
    for line in body_md.splitlines():
        line = line.strip()
        if line.startswith("# "):
            return line[2:].strip()[:160]
    for line in body_md.splitlines():
        line = line.strip()
        if line.startswith("## ") and "Content Calendar" not in line and "Brand Voice" not in line:
            return line[3:].strip()[:160]
    return fallback


def extract_meta(body_md: str) -> Dict[str, str]:
    """Extract SEO meta info from blog outputs (Meta Title / Meta Description)."""
    meta: Dict[str, str] = {}
    for key in ("Meta Title", "Meta Description"):
        pattern = rf"\*\*{re.escape(key)}:\*\*\s*(.+)"
        m = re.search(pattern, body_md)
        if m:
            meta[key.lower().replace(" ", "_")] = m.group(1).strip()
    return meta


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def serialize_doc(doc: Dict[str, Any]) -> Dict[str, Any]:
    """Recursively convert datetime objects to ISO strings, drop _id."""
    if not isinstance(doc, dict):
        return doc
    cleaned: Dict[str, Any] = {}
    for k, v in doc.items():
        if k == "_id":
            continue
        if isinstance(v, datetime):
            cleaned[k] = v.isoformat()
        elif isinstance(v, dict):
            cleaned[k] = serialize_doc(v)
        elif isinstance(v, list):
            cleaned[k] = [serialize_doc(x) if isinstance(x, dict) else (x.isoformat() if isinstance(x, datetime) else x) for x in v]
        else:
            cleaned[k] = v
    return cleaned
