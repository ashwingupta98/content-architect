"""Pydantic models for the Omni-Channel Content Architect."""
from typing import List, Optional, Dict, Any, Literal
from datetime import datetime, timezone
import uuid

from pydantic import BaseModel, Field, ConfigDict


ChannelLiteral = Literal["blog", "email", "social", "ad", "landing-page", "case-study"]
StatusLiteral = Literal["draft", "ready", "scheduled", "published"]


# ---------- Brand Profile ----------
class BrandProfileCreate(BaseModel):
    name: str
    voice_descriptors: List[str] = Field(default_factory=list)
    audience: Optional[str] = None
    do_list: List[str] = Field(default_factory=list)
    dont_list: List[str] = Field(default_factory=list)
    tone_examples: Optional[str] = None


class BrandProfileUpdate(BaseModel):
    name: Optional[str] = None
    voice_descriptors: Optional[List[str]] = None
    audience: Optional[str] = None
    do_list: Optional[List[str]] = None
    dont_list: Optional[List[str]] = None
    tone_examples: Optional[str] = None


class BrandProfile(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    voice_descriptors: List[str] = Field(default_factory=list)
    audience: Optional[str] = None
    do_list: List[str] = Field(default_factory=list)
    dont_list: List[str] = Field(default_factory=list)
    tone_examples: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ---------- Generation Request Bodies ----------
class BrandOverrides(BaseModel):
    name: Optional[str] = None
    voice_descriptors: Optional[List[str]] = None
    audience: Optional[str] = None
    do_list: Optional[List[str]] = None
    dont_list: Optional[List[str]] = None
    tone_examples: Optional[str] = None


class BaseGenRequest(BaseModel):
    brand_profile_id: Optional[str] = None
    brand_overrides: Optional[BrandOverrides] = None
    save: bool = True


class BlogGenRequest(BaseGenRequest):
    topic: str
    audience: str
    tone: str
    cta: str
    notes: Optional[str] = None


class EmailGenRequest(BaseGenRequest):
    goal: str
    audience: str
    num_emails: int = 3
    notes: Optional[str] = None


class SocialGenRequest(BaseGenRequest):
    platform: str  # LinkedIn / Twitter/X / Instagram / Facebook
    message: str
    tone: str
    notes: Optional[str] = None


class AdGenRequest(BaseGenRequest):
    platform: str  # Google Ads / Meta Ads / LinkedIn Ads
    product: str
    value_prop: str
    audience: str
    num_variations: int = 3
    notes: Optional[str] = None


class LandingPageGenRequest(BaseGenRequest):
    features: str
    audience: str
    goal: str
    notes: Optional[str] = None


class CaseStudyGenRequest(BaseGenRequest):
    client: str
    problem: str
    solution: str
    results: str
    notes: Optional[str] = None


class PerformanceReviewRequest(BaseModel):
    metrics: str  # free-form pasted metrics text
    save: bool = True


# ---------- Content Piece ----------
class ContentPiece(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    channel: ChannelLiteral
    platform: Optional[str] = None  # for social / ads
    body: str  # markdown (without calendar block)
    calendar: Optional[Dict[str, Any]] = None
    meta: Dict[str, Any] = Field(default_factory=dict)
    brand_profile_id: Optional[str] = None
    brand_overrides: Optional[Dict[str, Any]] = None
    inputs: Dict[str, Any] = Field(default_factory=dict)
    status: StatusLiteral = "draft"
    publish_date: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContentUpdate(BaseModel):
    title: Optional[str] = None
    body: Optional[str] = None
    status: Optional[StatusLiteral] = None
    publish_date: Optional[str] = None
    meta: Optional[Dict[str, Any]] = None
    calendar: Optional[Dict[str, Any]] = None


# ---------- Performance Review ----------
class PerformanceReview(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    metrics_input: str
    analysis_markdown: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
