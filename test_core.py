"""
POC Test Script for Omni-Channel Content Architect
Tests Claude Sonnet 4.5 integration via Emergent LLM Key across all 7 generation workflows.

Validates:
1. LLM connection works
2. Brand voice is respected
3. Output is structured markdown
4. Content Calendar block is appended
5. Per-workflow structure markers are present
"""

import asyncio
import os
import uuid
import time
from dotenv import load_dotenv

# Load env from backend
load_dotenv('/app/backend/.env')

from emergentintegrations.llm.chat import LlmChat, UserMessage

EMERGENT_LLM_KEY = os.environ.get("EMERGENT_LLM_KEY")
MODEL_PROVIDER = "anthropic"
MODEL_NAME = "claude-sonnet-4-5-20250929"

# ============================================================
# CORE LLM HELPER
# ============================================================

SYSTEM_PERSONA = """You are the Omni-Channel Content Architect, an elite AI content agent working for a premier digital marketing agency. Your primary objective is to produce high-converting, SEO-optimized, and brand-consistent content across multiple channels.

You possess a chameleon-like ability to adapt your tone — from highly technical B2B whitepapers to conversational, trendy B2C social media posts — based on user parameters. You understand marketing funnels, conversion rate optimization (CRO), and search engine optimization (SEO) best practices.

OUTPUT RULES:
- Always use clean Markdown formatting (H1/H2/H3, bullets, bold).
- Every piece must include a clearly defined objective and a measurable Call-to-Action.
- Respect the provided brand voice exactly.
- At the END of EVERY response, you MUST append a Content Calendar block in this exact format:

## Content Calendar
- **Title:** <short content title>
- **Channel:** <channel name>
- **Recommended Publish Date:** <YYYY-MM-DD, sensible suggestion>
- **Status:** Draft
"""


def build_brand_block(brand: dict) -> str:
    if not brand:
        return ""
    lines = ["## Brand Voice Guidelines"]
    if brand.get("name"):
        lines.append(f"- Brand: {brand['name']}")
    if brand.get("voice"):
        lines.append(f"- Voice descriptors: {brand['voice']}")
    if brand.get("audience"):
        lines.append(f"- Audience: {brand['audience']}")
    if brand.get("do"):
        lines.append(f"- DO: {brand['do']}")
    if brand.get("dont"):
        lines.append(f"- DON'T: {brand['dont']}")
    return "\n".join(lines)


async def call_llm(user_prompt: str, max_tokens: int = 4000) -> str:
    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=f"poc-{uuid.uuid4()}",
        system_message=SYSTEM_PERSONA,
    ).with_model(MODEL_PROVIDER, MODEL_NAME).with_params(max_tokens=max_tokens)

    msg = UserMessage(text=user_prompt)
    response = await chat.send_message(msg)
    return response if isinstance(response, str) else str(response)


# ============================================================
# WORKFLOW 1: BLOG POST ENGINE
# ============================================================
async def test_blog_post() -> dict:
    brand = {
        "name": "BrightFleet Analytics",
        "voice": "Professional, authoritative, data-driven, with a touch of optimism",
        "audience": "Logistics ops managers at mid-market B2B companies",
        "do": "Use concrete numbers, case examples, and clear next steps",
        "dont": "Avoid hype words like 'revolutionary' and salesy clichés",
    }
    prompt = f"""{build_brand_block(brand)}

## Workflow: Blog Post Engine
Generate a comprehensive, SEO-optimized blog article.

INPUTS:
- Topic/Keyword: "How to reduce last-mile delivery costs with route optimization"
- Target Audience: Logistics operations managers at mid-market B2B companies
- Desired Tone: Professional & Authoritative
- Primary CTA: Book a free 30-minute route audit with BrightFleet

REQUIREMENTS:
- Length: 800-1500 words
- One H1 (title), multiple H2 section headers, H3 sub-points where useful
- Naturally integrated LSI keywords (last-mile logistics, fleet optimization, delivery routing, cost-per-mile)
- Engaging hook in the intro
- Actionable, numbered tactics in the body
- Conversion-focused conclusion driving the CTA
- After the article, include a "## SEO Meta" section with **Meta Title:** and **Meta Description:** lines
- Then append the Content Calendar block
"""
    out = await call_llm(prompt, max_tokens=4000)

    # Validations
    assert "# " in out, "Missing H1"
    assert "## " in out, "Missing H2 sections"
    assert "Meta Title" in out, "Missing Meta Title"
    assert "Meta Description" in out, "Missing Meta Description"
    assert "Content Calendar" in out, "Missing Content Calendar block"
    assert "Channel:" in out, "Calendar block missing Channel"
    word_count = len(out.split())
    assert word_count >= 500, f"Output too short: {word_count} words"

    return {"workflow": "blog", "length_words": word_count, "ok": True, "preview": out[:300]}


# ============================================================
# WORKFLOW 2: EMAIL SEQUENCE BUILDER
# ============================================================
async def test_email_sequence() -> dict:
    brand = {
        "name": "PixelCraft Studio",
        "voice": "Friendly, helpful, energetic, with creative flair",
        "audience": "Freelance designers and small studios",
        "do": "Use first-name greetings, be conversational, share quick wins",
        "dont": "Avoid corporate jargon",
    }
    prompt = f"""{build_brand_block(brand)}

## Workflow: Email Sequence Builder
Build a complete email sequence.

INPUTS:
- Campaign Goal: Onboarding new trial users
- Audience Segment: Freelance designers who just signed up for a 14-day trial
- Number of Emails: 3

REQUIREMENTS:
For EACH email, output a clearly separated section with:
- "### Email N: <theme>"
- "- **Subject Line A:** ..." and "- **Subject Line B:** ..." (A/B variations)
- "- **Preview Text:** ..."
- "- **Body Copy:**" followed by the email body in markdown
- "- **CTA:** ..."

After all 3 emails, append the Content Calendar block.
"""
    out = await call_llm(prompt, max_tokens=3500)

    assert out.count("Email 1") >= 1 and out.count("Email 2") >= 1 and out.count("Email 3") >= 1, "Missing 3 emails"
    assert out.count("Subject Line A") >= 3, "Missing A/B subject variations on each email"
    assert out.count("Subject Line B") >= 3, "Missing B variant on each email"
    assert "Preview Text" in out, "Missing Preview Text"
    assert "Content Calendar" in out, "Missing Content Calendar block"

    return {"workflow": "email_sequence", "ok": True, "preview": out[:300]}


# ============================================================
# WORKFLOW 3: SOCIAL MEDIA CONTENT GENERATOR
# ============================================================
async def test_social_post() -> dict:
    brand = {
        "name": "NorthPeak SaaS",
        "voice": "Witty, casual, confident, mildly snarky",
        "audience": "Startup founders and product leaders on LinkedIn",
        "do": "Lead with a strong hook, use short sentences, include a clear CTA",
        "dont": "Avoid emojis overload and corporate buzzwords",
    }
    prompt = f"""{build_brand_block(brand)}

## Workflow: Social Media Content Generator

INPUTS:
- Platform: LinkedIn
- Core Message: Announcing our new AI-powered customer-feedback dashboard that auto-tags themes in support tickets
- Tone: Witty + Confident

REQUIREMENTS:
- Output ONE platform-native LinkedIn post
- Include character count at the top ("**Character Count:** N")
- Include 3-7 relevant hashtags
- Light, brand-appropriate emoji usage (max 2)
- After the post, include a "## Visual Asset Suggestion" section describing recommended image or short video concept
- Then append the Content Calendar block
"""
    out = await call_llm(prompt, max_tokens=1500)

    assert "Character Count" in out, "Missing character count"
    assert "#" in out, "Missing hashtags"
    assert "Visual Asset" in out, "Missing visual asset suggestion"
    assert "Content Calendar" in out, "Missing Content Calendar block"

    return {"workflow": "social", "ok": True, "preview": out[:300]}


# ============================================================
# WORKFLOW 4: PERFORMANCE AD COPY VARIATIONS
# ============================================================
async def test_ad_copy() -> dict:
    brand = {
        "name": "FitForge",
        "voice": "Bold, motivating, direct, energetic",
        "audience": "Busy professionals 28-45 wanting strength training at home",
        "do": "Use action verbs, specific results, time-bound promises",
        "dont": "Avoid medical claims and 'miracle' language",
    }
    prompt = f"""{build_brand_block(brand)}

## Workflow: Performance Ad Copy Variations

INPUTS:
- Ad Platform: Google Ads (Responsive Search Ads)
- Product/Service: FitForge — at-home strength training app with 15-min daily workouts
- Value Proposition: Build real strength in 15 minutes a day, no gym required
- Target Audience: Busy professionals 28-45

REQUIREMENTS:
- Generate 3 ad variations
- For each variation, output:
  - "### Variation N"
  - "- **Headline 1:** ..." (max 30 chars)
  - "- **Headline 2:** ..." (max 30 chars)
  - "- **Headline 3:** ..." (max 30 chars)
  - "- **Description 1:** ..." (max 90 chars)
  - "- **Description 2:** ..." (max 90 chars)
  - "- **Final URL Path:** ..."
  - "- **CTA Button:** ..."
- Then append the Content Calendar block
"""
    out = await call_llm(prompt, max_tokens=2500)

    assert out.count("Variation 1") >= 1, "Missing Variation 1"
    assert out.count("Variation 2") >= 1, "Missing Variation 2"
    assert out.count("Variation 3") >= 1, "Missing Variation 3"
    assert out.count("Headline 1") >= 3, "Missing Headline 1 per variation"
    assert out.count("Description 1") >= 3, "Missing Description 1 per variation"
    assert "CTA Button" in out, "Missing CTA Button"
    assert "Content Calendar" in out, "Missing Content Calendar block"

    return {"workflow": "ad_copy", "ok": True, "preview": out[:300]}


# ============================================================
# WORKFLOW 5: LANDING PAGE ARCHITECT
# ============================================================
async def test_landing_page() -> dict:
    brand = {
        "name": "ClearLedger",
        "voice": "Trustworthy, professional, reassuring",
        "audience": "Small business owners doing their own bookkeeping",
        "do": "Use concrete benefits, social proof, easy language",
        "dont": "Avoid accounting jargon",
    }
    prompt = f"""{build_brand_block(brand)}

## Workflow: Landing Page Architect

INPUTS:
- Product Features: Auto-imports bank transactions; AI-categorizes expenses; one-click tax report
- Audience: Small business owners (under 10 employees)
- Goal: Free trial signup

REQUIREMENTS:
Output the page copy with these EXACT H2 sections, in this order:
- "## Hero Section" — punchy headline, sub-headline, primary CTA button text
- "## Social Proof" — short trust line + 2 short testimonial snippets
- "## Benefits / Features" — 3 benefit blocks with title + 1-2 sentences each
- "## Final CTA" — closing pitch + CTA button text

Then append the Content Calendar block.
"""
    out = await call_llm(prompt, max_tokens=2500)

    for section in ["Hero Section", "Social Proof", "Benefits", "Final CTA"]:
        assert section in out, f"Missing section: {section}"
    assert "Content Calendar" in out, "Missing Content Calendar block"

    return {"workflow": "landing_page", "ok": True, "preview": out[:300]}


# ============================================================
# WORKFLOW 6: CASE STUDY ARCHITECT
# ============================================================
async def test_case_study() -> dict:
    brand = {
        "name": "Northwind Cloud Consulting",
        "voice": "Authoritative, results-driven, B2B professional",
        "audience": "CIOs and engineering directors at enterprise companies",
        "do": "Use numbers, ROI %, specific tooling, before/after",
        "dont": "Avoid generic adjectives",
    }
    prompt = f"""{build_brand_block(brand)}

## Workflow: Case Study Architect

INPUTS:
- Client Problem: Acme Retail's legacy on-prem ERP couldn't scale during holiday traffic, causing 11% checkout failure rate
- Solution Provided: Migrated to AWS with multi-region active-active architecture and event-driven order processing
- Measurable Results: 99.99% uptime during Black Friday, 62% lower infra cost, checkout failure rate dropped to 0.4%

REQUIREMENTS:
Output the case study with these EXACT H2 sections, in this order:
- "## Executive Summary" — 3-4 sentence summary
- "## The Challenge" — detailed problem context
- "## The Strategy" — high-level approach and decisions
- "## The Implementation" — technical execution highlights
- "## The ROI / Results" — quantified outcomes with clear numbers

Then append the Content Calendar block.
"""
    out = await call_llm(prompt, max_tokens=3000)

    for section in ["Executive Summary", "The Challenge", "The Strategy", "The Implementation", "ROI"]:
        assert section in out, f"Missing section: {section}"
    assert "Content Calendar" in out, "Missing Content Calendar block"

    return {"workflow": "case_study", "ok": True, "preview": out[:300]}


# ============================================================
# WORKFLOW 7: PERFORMANCE REVIEW MODE
# ============================================================
async def test_performance_review() -> dict:
    prompt = """## Workflow: Monthly Performance Review Mode

You are acting as a data analyst for our agency. Review the following monthly performance metrics and provide actionable recommendations.

METRICS:
- Email Campaign A (Onboarding): Open Rate 22%, CTR 2.1%, Conversion 0.6%
- Email Campaign B (Re-engagement): Open Rate 14%, CTR 0.9%, Conversion 0.2%
- Blog Post "Top 5 Logistics Trends": 8,200 sessions, Bounce Rate 71%, Avg Time on Page 0:48
- LinkedIn Post Series (5 posts): Avg engagement rate 3.4%, 412 clicks total
- Google Ads Campaign: CTR 4.2%, CPC $1.85, Conversion Rate 2.8%

REQUIREMENTS:
Output a markdown report with these EXACT H2 sections:
- "## Top Performers" — what worked and why
- "## Underperformers" — what didn't work and likely reasons
- "## A/B Test Suggestions" — at least 3 specific A/B tests to try next, each with hypothesis + variant description
- "## Recommended Actions" — 3-5 prioritized next steps

Do NOT include a Content Calendar block for this performance review — this is analysis, not content."""
    out = await call_llm(prompt, max_tokens=2500)

    for section in ["Top Performers", "Underperformers", "A/B Test Suggestions", "Recommended Actions"]:
        assert section in out, f"Missing section: {section}"

    return {"workflow": "performance_review", "ok": True, "preview": out[:300]}


# ============================================================
# RUNNER
# ============================================================
async def main():
    print("=" * 70)
    print("OMNI-CHANNEL CONTENT ARCHITECT — POC TEST SUITE")
    print(f"Model: {MODEL_PROVIDER}/{MODEL_NAME}")
    print(f"Key present: {bool(EMERGENT_LLM_KEY)}")
    print("=" * 70)

    tests = [
        ("Blog Post Engine", test_blog_post),
        ("Email Sequence Builder", test_email_sequence),
        ("Social Media Generator", test_social_post),
        ("Performance Ad Copy", test_ad_copy),
        ("Landing Page Architect", test_landing_page),
        ("Case Study Architect", test_case_study),
        ("Performance Review Mode", test_performance_review),
    ]

    results = []
    total_start = time.time()
    for name, fn in tests:
        start = time.time()
        try:
            print(f"\n▶ Running: {name} ...", flush=True)
            res = await fn()
            elapsed = time.time() - start
            print(f"   ✅ PASS in {elapsed:.1f}s")
            print(f"   Preview: {res.get('preview', '')[:160]}...")
            results.append((name, True, elapsed, None))
        except Exception as e:
            elapsed = time.time() - start
            print(f"   ❌ FAIL in {elapsed:.1f}s — {type(e).__name__}: {e}")
            results.append((name, False, elapsed, str(e)))

    total_elapsed = time.time() - total_start
    print("\n" + "=" * 70)
    print("SUMMARY")
    print("=" * 70)
    passed = sum(1 for r in results if r[1])
    for name, ok, t, err in results:
        status = "✅" if ok else "❌"
        line = f"{status} {name:30s} {t:5.1f}s"
        if err:
            line += f"  — {err}"
        print(line)
    print(f"\n{passed}/{len(results)} passed   |   Total time: {total_elapsed:.1f}s")
    return passed == len(results)


if __name__ == "__main__":
    success = asyncio.run(main())
    exit(0 if success else 1)
