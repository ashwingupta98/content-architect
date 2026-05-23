"""Omni-Channel Content Architect — FastAPI backend."""
from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
from datetime import datetime, timezone
import asyncio

from models import (
    BrandProfile,
    BrandProfileCreate,
    BrandProfileUpdate,
    BlogGenRequest,
    EmailGenRequest,
    SocialGenRequest,
    AdGenRequest,
    LandingPageGenRequest,
    CaseStudyGenRequest,
    PerformanceReviewRequest,
    ContentPiece,
    ContentUpdate,
    PerformanceReview,
)
from prompts import (
    SYSTEM_PERSONA,
    build_blog_prompt,
    build_email_sequence_prompt,
    build_social_prompt,
    build_ad_prompt,
    build_landing_page_prompt,
    build_case_study_prompt,
    build_performance_review_prompt,
)
from llm_service import generate as llm_generate
from utils import split_calendar, extract_title, extract_meta, now_iso, serialize_doc


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

app = FastAPI(title="Omni-Channel Content Architect")
api_router = APIRouter(prefix="/api")

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


# --------- Helpers ---------
async def _load_brand_profile(brand_profile_id: Optional[str]) -> Optional[dict]:
    if not brand_profile_id:
        return None
    doc = await db.brand_profiles.find_one({"id": brand_profile_id}, {"_id": 0})
    return doc


async def _save_content(
    channel: str,
    body: str,
    inputs: dict,
    brand_profile_id: Optional[str],
    brand_overrides: Optional[dict],
    platform: Optional[str] = None,
) -> ContentPiece:
    main, calendar = split_calendar(body)
    title = extract_title(main, fallback=channel.replace("-", " ").title())
    meta = extract_meta(main) if channel == "blog" else {}

    piece = ContentPiece(
        title=title,
        channel=channel,  # type: ignore
        platform=platform,
        body=main,
        calendar=calendar,
        meta=meta,
        brand_profile_id=brand_profile_id,
        brand_overrides=brand_overrides,
        inputs=inputs,
        status="draft",
    )
    doc = piece.model_dump()
    doc["created_at"] = doc["created_at"].isoformat()
    doc["updated_at"] = doc["updated_at"].isoformat()
    await db.content_pieces.insert_one(doc)
    return piece


def _serialize_piece(doc: dict) -> dict:
    return serialize_doc(doc)


# --------- Health ---------
@api_router.get("/")
async def root():
    return {"name": "Omni-Channel Content Architect", "status": "ok"}


# --------- Brand Profiles ---------
@api_router.post("/brand-profiles", response_model=BrandProfile)
async def create_brand_profile(payload: BrandProfileCreate):
    profile = BrandProfile(**payload.model_dump())
    doc = profile.model_dump()
    doc["created_at"] = doc["created_at"].isoformat()
    doc["updated_at"] = doc["updated_at"].isoformat()
    await db.brand_profiles.insert_one(doc)
    return profile


@api_router.get("/brand-profiles")
async def list_brand_profiles():
    docs = await db.brand_profiles.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return [serialize_doc(d) for d in docs]


@api_router.get("/brand-profiles/{profile_id}")
async def get_brand_profile(profile_id: str):
    doc = await db.brand_profiles.find_one({"id": profile_id}, {"_id": 0})
    if not doc:
        raise HTTPException(404, "Brand profile not found")
    return serialize_doc(doc)


@api_router.put("/brand-profiles/{profile_id}")
async def update_brand_profile(profile_id: str, payload: BrandProfileUpdate):
    update = {k: v for k, v in payload.model_dump().items() if v is not None}
    if not update:
        raise HTTPException(400, "No fields to update")
    update["updated_at"] = now_iso()
    res = await db.brand_profiles.update_one({"id": profile_id}, {"$set": update})
    if res.matched_count == 0:
        raise HTTPException(404, "Brand profile not found")
    doc = await db.brand_profiles.find_one({"id": profile_id}, {"_id": 0})
    return serialize_doc(doc)


@api_router.delete("/brand-profiles/{profile_id}")
async def delete_brand_profile(profile_id: str):
    res = await db.brand_profiles.delete_one({"id": profile_id})
    if res.deleted_count == 0:
        raise HTTPException(404, "Brand profile not found")
    return {"deleted": True, "id": profile_id}


# --------- Generation Endpoints ---------
async def _generate_and_save(channel: str, request, prompt_builder, max_tokens: int, platform: Optional[str] = None):
    brand = await _load_brand_profile(request.brand_profile_id)
    overrides = request.brand_overrides.model_dump() if request.brand_overrides else None
    inputs = request.model_dump(exclude={"brand_profile_id", "brand_overrides", "save"})
    user_prompt = prompt_builder(inputs, brand, overrides)

    try:
        body = await asyncio.wait_for(
            llm_generate(SYSTEM_PERSONA, user_prompt, max_tokens=max_tokens),
            timeout=120.0,
        )
    except asyncio.TimeoutError:
        raise HTTPException(504, "LLM generation timed out. Please try again.")
    except Exception as e:
        logger.exception("Generation failed")
        raise HTTPException(502, f"LLM generation failed: {e}")

    piece = None
    if request.save:
        piece = await _save_content(
            channel=channel,
            body=body,
            inputs=inputs,
            brand_profile_id=request.brand_profile_id,
            brand_overrides=overrides,
            platform=platform,
        )

    main, calendar = split_calendar(body)
    return {
        "channel": channel,
        "title": piece.title if piece else extract_title(main, fallback=channel.title()),
        "body": main,
        "calendar": calendar,
        "meta": piece.meta if piece else (extract_meta(main) if channel == "blog" else {}),
        "raw": body,
        "saved_id": piece.id if piece else None,
    }


@api_router.post("/generate/blog")
async def generate_blog(req: BlogGenRequest):
    return await _generate_and_save("blog", req, build_blog_prompt, max_tokens=4000)


@api_router.post("/generate/email-sequence")
async def generate_email_sequence(req: EmailGenRequest):
    return await _generate_and_save("email", req, build_email_sequence_prompt, max_tokens=4000)


@api_router.post("/generate/social")
async def generate_social(req: SocialGenRequest):
    return await _generate_and_save(
        "social", req, build_social_prompt, max_tokens=1500, platform=req.platform
    )


@api_router.post("/generate/ad-copy")
async def generate_ad_copy(req: AdGenRequest):
    return await _generate_and_save(
        "ad", req, build_ad_prompt, max_tokens=2500, platform=req.platform
    )


@api_router.post("/generate/landing-page")
async def generate_landing(req: LandingPageGenRequest):
    return await _generate_and_save("landing-page", req, build_landing_page_prompt, max_tokens=2500)


@api_router.post("/generate/case-study")
async def generate_case_study(req: CaseStudyGenRequest):
    return await _generate_and_save("case-study", req, build_case_study_prompt, max_tokens=3000)


# --------- Performance Review ---------
@api_router.post("/analyze/performance")
async def analyze_performance(req: PerformanceReviewRequest):
    user_prompt = build_performance_review_prompt(req.metrics)
    try:
        analysis = await asyncio.wait_for(
            llm_generate(SYSTEM_PERSONA, user_prompt, max_tokens=2500),
            timeout=120.0,
        )
    except asyncio.TimeoutError:
        raise HTTPException(504, "LLM generation timed out. Please try again.")
    except Exception as e:
        logger.exception("Performance review failed")
        raise HTTPException(502, f"LLM generation failed: {e}")

    pr = PerformanceReview(metrics_input=req.metrics, analysis_markdown=analysis)
    if req.save:
        doc = pr.model_dump()
        doc["created_at"] = doc["created_at"].isoformat()
        await db.performance_reviews.insert_one(doc)
    return serialize_doc(pr.model_dump())


@api_router.get("/performance-reviews")
async def list_performance_reviews():
    docs = await db.performance_reviews.find({}, {"_id": 0}).sort("created_at", -1).to_list(200)
    return [serialize_doc(d) for d in docs]


# --------- Content Library ---------
@api_router.get("/content")
async def list_content(
    channel: Optional[str] = None,
    status: Optional[str] = None,
    brand_profile_id: Optional[str] = None,
    search: Optional[str] = None,
    limit: int = 200,
):
    query: dict = {}
    if channel:
        query["channel"] = channel
    if status:
        query["status"] = status
    if brand_profile_id:
        query["brand_profile_id"] = brand_profile_id
    if search:
        # case-insensitive search over title + body
        query["$or"] = [
            {"title": {"$regex": search, "$options": "i"}},
            {"body": {"$regex": search, "$options": "i"}},
        ]
    docs = await db.content_pieces.find(query, {"_id": 0}).sort("created_at", -1).to_list(limit)
    return [serialize_doc(d) for d in docs]


@api_router.get("/content/{content_id}")
async def get_content(content_id: str):
    doc = await db.content_pieces.find_one({"id": content_id}, {"_id": 0})
    if not doc:
        raise HTTPException(404, "Content piece not found")
    return serialize_doc(doc)


@api_router.put("/content/{content_id}")
async def update_content(content_id: str, payload: ContentUpdate):
    update = {k: v for k, v in payload.model_dump().items() if v is not None}
    if not update:
        raise HTTPException(400, "No fields to update")
    update["updated_at"] = now_iso()
    res = await db.content_pieces.update_one({"id": content_id}, {"$set": update})
    if res.matched_count == 0:
        raise HTTPException(404, "Content piece not found")
    doc = await db.content_pieces.find_one({"id": content_id}, {"_id": 0})
    return serialize_doc(doc)


@api_router.delete("/content/{content_id}")
async def delete_content(content_id: str):
    res = await db.content_pieces.delete_one({"id": content_id})
    if res.deleted_count == 0:
        raise HTTPException(404, "Content piece not found")
    return {"deleted": True, "id": content_id}


PROMPT_BUILDERS_MAP = {
    "blog": (build_blog_prompt, 4000),
    "email": (build_email_sequence_prompt, 4000),
    "social": (build_social_prompt, 1500),
    "ad": (build_ad_prompt, 2500),
    "landing-page": (build_landing_page_prompt, 2500),
    "case-study": (build_case_study_prompt, 3000),
}


@api_router.post("/content/{content_id}/regenerate")
async def regenerate_content(content_id: str):
    doc = await db.content_pieces.find_one({"id": content_id}, {"_id": 0})
    if not doc:
        raise HTTPException(404, "Content piece not found")

    channel = doc["channel"]
    if channel not in PROMPT_BUILDERS_MAP:
        raise HTTPException(400, f"Cannot regenerate channel: {channel}")
    builder, max_tokens = PROMPT_BUILDERS_MAP[channel]

    brand = await _load_brand_profile(doc.get("brand_profile_id"))
    overrides = doc.get("brand_overrides")
    inputs = doc.get("inputs", {})
    user_prompt = builder(inputs, brand, overrides)

    try:
        body = await asyncio.wait_for(
            llm_generate(SYSTEM_PERSONA, user_prompt, max_tokens=max_tokens),
            timeout=120.0,
        )
    except asyncio.TimeoutError:
        raise HTTPException(504, "LLM generation timed out. Please try again.")
    except Exception as e:
        logger.exception("Regenerate failed")
        raise HTTPException(502, f"LLM generation failed: {e}")

    main, calendar = split_calendar(body)
    new_title = extract_title(main, fallback=doc.get("title", "Untitled"))
    meta = extract_meta(main) if channel == "blog" else doc.get("meta", {})

    await db.content_pieces.update_one(
        {"id": content_id},
        {
            "$set": {
                "title": new_title,
                "body": main,
                "calendar": calendar,
                "meta": meta,
                "updated_at": now_iso(),
            }
        },
    )
    updated = await db.content_pieces.find_one({"id": content_id}, {"_id": 0})
    return serialize_doc(updated)


# --------- Stats Endpoint ---------
@api_router.get("/stats")
async def dashboard_stats():
    """Return monthly/weekly/daily output counts and channel breakdown vs targets."""
    now = datetime.now(timezone.utc)
    month_start = datetime(now.year, now.month, 1, tzinfo=timezone.utc)
    # 7-day window
    from datetime import timedelta

    week_start = now - timedelta(days=7)
    day_start = datetime(now.year, now.month, now.day, tzinfo=timezone.utc)

    async def count(query):
        return await db.content_pieces.count_documents(query)

    total = await count({})
    monthly_total = await count({"created_at": {"$gte": month_start.isoformat()}})
    weekly_total = await count({"created_at": {"$gte": week_start.isoformat()}})
    daily_total = await count({"created_at": {"$gte": day_start.isoformat()}})

    blog_month = await count({"channel": "blog", "created_at": {"$gte": month_start.isoformat()}})
    email_week = await count({"channel": "email", "created_at": {"$gte": week_start.isoformat()}})
    social_day = await count({"channel": "social", "created_at": {"$gte": day_start.isoformat()}})
    ad_total = await count({"channel": "ad"})
    landing_total = await count({"channel": "landing-page"})
    case_total = await count({"channel": "case-study"})

    by_channel = {
        "blog": await count({"channel": "blog"}),
        "email": await count({"channel": "email"}),
        "social": await count({"channel": "social"}),
        "ad": ad_total,
        "landing-page": landing_total,
        "case-study": case_total,
    }

    brand_profiles_count = await db.brand_profiles.count_documents({})

    return {
        "total_content": total,
        "monthly_total": monthly_total,
        "weekly_total": weekly_total,
        "daily_total": daily_total,
        "brand_profiles_count": brand_profiles_count,
        "targets": {
            "blog_month": {"current": blog_month, "min": 8, "max": 12, "label": "Blogs / month"},
            "email_week": {"current": email_week, "min": 1, "max": 1, "label": "Email campaigns / week"},
            "social_day": {"current": social_day, "min": 1, "max": 5, "label": "Social posts / day"},
        },
        "by_channel": by_channel,
    }


@api_router.get("/recent")
async def recent_content(limit: int = 8):
    docs = await db.content_pieces.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    return [serialize_doc(d) for d in docs]


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
