"""Prompt templates for each generation workflow."""
from typing import Optional, Dict, Any, List

SYSTEM_PERSONA = """You are the Omni-Channel Content Architect, an elite AI content agent working for a premier digital marketing agency. Your primary objective is to produce high-converting, SEO-optimized, and brand-consistent content across multiple channels.

You possess a chameleon-like ability to adapt your tone — from highly technical B2B whitepapers to conversational, trendy B2C social media posts — based on user parameters. You understand marketing funnels, conversion rate optimization (CRO), and search engine optimization (SEO) best practices.

OUTPUT RULES:
- Always use clean Markdown formatting (H1/H2/H3, bullets, bold).
- Every piece must include a clearly defined objective and a measurable Call-to-Action.
- Respect the provided brand voice exactly.
- At the END of EVERY content-generation response, you MUST append a Content Calendar block in this exact format:

## Content Calendar
- **Title:** <short content title>
- **Channel:** <channel name>
- **Recommended Publish Date:** <YYYY-MM-DD, sensible suggestion>
- **Status:** Draft
"""


def _brand_block(brand: Optional[Dict[str, Any]], overrides: Optional[Dict[str, Any]]) -> str:
    """Build a brand voice block from a profile + optional per-generation overrides."""
    merged = {}
    if brand:
        merged.update({k: v for k, v in brand.items() if v})
    if overrides:
        merged.update({k: v for k, v in overrides.items() if v})

    if not merged:
        return "## Brand Voice Guidelines\n- No brand profile selected. Use a balanced professional tone."

    lines = ["## Brand Voice Guidelines"]
    name = merged.get("name")
    if name:
        lines.append(f"- Brand: {name}")
    voice = merged.get("voice_descriptors") or merged.get("voice")
    if voice:
        if isinstance(voice, list):
            voice = ", ".join(voice)
        lines.append(f"- Voice descriptors: {voice}")
    audience = merged.get("audience")
    if audience:
        lines.append(f"- Audience: {audience}")
    do_list = merged.get("do_list") or merged.get("do")
    if do_list:
        if isinstance(do_list, list):
            do_list = "; ".join(do_list)
        lines.append(f"- DO: {do_list}")
    dont_list = merged.get("dont_list") or merged.get("dont")
    if dont_list:
        if isinstance(dont_list, list):
            dont_list = "; ".join(dont_list)
        lines.append(f"- DON'T: {dont_list}")
    examples = merged.get("tone_examples")
    if examples:
        lines.append(f"- Tone examples: {examples}")
    return "\n".join(lines)


def build_blog_prompt(inputs: Dict[str, Any], brand: Optional[Dict[str, Any]], overrides: Optional[Dict[str, Any]]) -> str:
    return f"""{_brand_block(brand, overrides)}

## Workflow: Blog Post Engine
Generate a comprehensive, SEO-optimized blog article.

INPUTS:
- Topic / Primary Keyword: {inputs.get('topic', '')}
- Target Audience: {inputs.get('audience', '')}
- Desired Tone: {inputs.get('tone', '')}
- Primary CTA: {inputs.get('cta', '')}
- Additional Notes: {inputs.get('notes', '') or 'none'}

REQUIREMENTS:
- Length: 800-1500 words
- One H1 title; multiple H2 section headers; H3 sub-points where useful
- Naturally integrate LSI keywords related to the primary keyword
- Engaging hook in the introduction
- Actionable, numbered tactics in the body
- Conversion-focused conclusion driving the CTA
- After the article, include a "## SEO Meta" section with bullet lines: **Meta Title:** ... (max ~60 chars) and **Meta Description:** ... (max ~160 chars)
- Then append the Content Calendar block
"""


def build_email_sequence_prompt(inputs: Dict[str, Any], brand: Optional[Dict[str, Any]], overrides: Optional[Dict[str, Any]]) -> str:
    return f"""{_brand_block(brand, overrides)}

## Workflow: Email Sequence Builder
Build a complete email sequence.

INPUTS:
- Campaign Goal: {inputs.get('goal', '')}
- Audience Segment: {inputs.get('audience', '')}
- Number of Emails: {inputs.get('num_emails', 3)}
- Additional Notes: {inputs.get('notes', '') or 'none'}

REQUIREMENTS:
For EACH email, output a clearly separated section with:
- "### Email N: <theme>"
- "- **Subject Line A:** ..." and "- **Subject Line B:** ..." (A/B variations)
- "- **Preview Text:** ..."
- "- **Body Copy:**" followed by the email body in markdown
- "- **CTA:** ..."

After all emails, append the Content Calendar block.
"""


def build_social_prompt(inputs: Dict[str, Any], brand: Optional[Dict[str, Any]], overrides: Optional[Dict[str, Any]]) -> str:
    platform = inputs.get('platform', 'LinkedIn')
    return f"""{_brand_block(brand, overrides)}

## Workflow: Social Media Content Generator

INPUTS:
- Platform: {platform}
- Core Message / Link: {inputs.get('message', '')}
- Tone: {inputs.get('tone', '')}
- Additional Notes: {inputs.get('notes', '') or 'none'}

REQUIREMENTS:
- Output ONE platform-native {platform} post
- Include character count at the top ("**Character Count:** N")
- Respect the typical platform character limit ({_platform_limit(platform)})
- Include relevant hashtags (3-7)
- Light, brand-appropriate emoji usage where the brand allows it
- After the post, include a "## Visual Asset Suggestion" section describing recommended image or short video concept
- Then append the Content Calendar block
"""


def _platform_limit(platform: str) -> str:
    limits = {
        'LinkedIn': 'approx. 3,000 characters; best engagement under 1,300',
        'Twitter/X': '280 characters max',
        'Twitter': '280 characters max',
        'X': '280 characters max',
        'Instagram': '2,200 character caption max; first 125 chars most important',
        'Facebook': '63,206 char limit; aim for under 250 for engagement',
    }
    return limits.get(platform, 'platform best practices')


def build_ad_prompt(inputs: Dict[str, Any], brand: Optional[Dict[str, Any]], overrides: Optional[Dict[str, Any]]) -> str:
    platform = inputs.get('platform', 'Google Ads')
    num_variations = int(inputs.get('num_variations', 3) or 3)
    spec_block = _ad_spec(platform)
    return f"""{_brand_block(brand, overrides)}

## Workflow: Performance Ad Copy Variations

INPUTS:
- Ad Platform: {platform}
- Product / Service: {inputs.get('product', '')}
- Value Proposition: {inputs.get('value_prop', '')}
- Target Audience: {inputs.get('audience', '')}
- Number of Variations: {num_variations}
- Additional Notes: {inputs.get('notes', '') or 'none'}

PLATFORM SPEC:
{spec_block}

REQUIREMENTS:
- Generate {num_variations} distinct ad variations.
- For EACH variation, output a section starting with "### Variation N" and include the fields listed in the platform spec above (use bullet lines like "- **Field:** value").
- After all variations, append the Content Calendar block.
"""


def _ad_spec(platform: str) -> str:
    if 'Google' in platform:
        return (
            "- 3 Headlines (max 30 chars each)\n"
            "- 2 Descriptions (max 90 chars each)\n"
            "- Final URL Path\n"
            "- CTA Button text"
        )
    if 'Meta' in platform or 'Facebook' in platform or 'Instagram' in platform:
        return (
            "- Primary Text (max 125 chars for in-feed best practice)\n"
            "- Headline (max 40 chars)\n"
            "- Description (max 30 chars)\n"
            "- CTA Button (e.g., Learn More, Sign Up)"
        )
    if 'LinkedIn' in platform:
        return (
            "- Introductory Text (max 150 chars recommended)\n"
            "- Headline (max 70 chars)\n"
            "- Description (max 100 chars)\n"
            "- CTA Button (Learn More / Sign Up / Register etc.)"
        )
    return "- Headline\n- Primary Text\n- Description\n- CTA Button"


def build_landing_page_prompt(inputs: Dict[str, Any], brand: Optional[Dict[str, Any]], overrides: Optional[Dict[str, Any]]) -> str:
    return f"""{_brand_block(brand, overrides)}

## Workflow: Landing Page Architect

INPUTS:
- Product Features: {inputs.get('features', '')}
- Audience: {inputs.get('audience', '')}
- Goal: {inputs.get('goal', '')}
- Additional Notes: {inputs.get('notes', '') or 'none'}

REQUIREMENTS:
Output the page copy with these EXACT H2 sections, in this order:
- "## Hero Section" — punchy headline, sub-headline, primary CTA button text
- "## Social Proof" — short trust line + 2 short testimonial snippets
- "## Benefits / Features" — 3 benefit blocks with title + 1-2 sentences each
- "## Final CTA" — closing pitch + CTA button text

Then append the Content Calendar block.
"""


def build_case_study_prompt(inputs: Dict[str, Any], brand: Optional[Dict[str, Any]], overrides: Optional[Dict[str, Any]]) -> str:
    return f"""{_brand_block(brand, overrides)}

## Workflow: Case Study Architect

INPUTS:
- Client / Project: {inputs.get('client', '')}
- Client Problem: {inputs.get('problem', '')}
- Solution Provided: {inputs.get('solution', '')}
- Measurable Results: {inputs.get('results', '')}
- Additional Notes: {inputs.get('notes', '') or 'none'}

REQUIREMENTS:
Output the case study with these EXACT H2 sections, in this order:
- "## Executive Summary" — 3-4 sentence summary
- "## The Challenge" — detailed problem context
- "## The Strategy" — high-level approach and decisions
- "## The Implementation" — technical / operational execution highlights
- "## The ROI / Results" — quantified outcomes with clear numbers

Then append the Content Calendar block.
"""


def build_performance_review_prompt(metrics_text: str) -> str:
    return f"""## Workflow: Monthly Performance Review Mode

You are acting as a data analyst for our agency. Review the following monthly performance metrics and provide actionable recommendations.

METRICS (raw user input):
{metrics_text}

REQUIREMENTS:
Output a markdown report with these EXACT H2 sections, in this order:
- "## Top Performers" — what worked and why
- "## Underperformers" — what didn't work and likely reasons
- "## A/B Test Suggestions" — at least 3 specific A/B tests to try next, each with hypothesis + variant description
- "## Recommended Actions" — 3-5 prioritized next steps

Do NOT include a Content Calendar block for this performance review — this is analysis, not content.
"""


PROMPT_BUILDERS = {
    'blog': build_blog_prompt,
    'email': build_email_sequence_prompt,
    'social': build_social_prompt,
    'ad': build_ad_prompt,
    'landing-page': build_landing_page_prompt,
    'case-study': build_case_study_prompt,
}
