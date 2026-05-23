import React from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

function Field({ label, htmlFor, children, hint }) {
    return (
        <div className="space-y-1.5">
            <Label
                htmlFor={htmlFor}
                className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold"
            >
                {label}
            </Label>
            {children}
            {hint && <div className="text-[11px] text-muted-foreground">{hint}</div>}
        </div>
    );
}

export function BlogForm({ values, onChange }) {
    const set = (k, v) => onChange({ ...values, [k]: v });
    return (
        <div className="space-y-4">
            <Field label="Topic / Primary Keyword" htmlFor="topic">
                <Input
                    id="topic"
                    placeholder="e.g. How to reduce last-mile delivery costs"
                    value={values.topic || ""}
                    onChange={(e) => set("topic", e.target.value)}
                    data-testid="blog-input-topic"
                />
            </Field>
            <Field label="Target Audience" htmlFor="audience">
                <Input
                    id="audience"
                    placeholder="e.g. Logistics ops managers at mid-market B2B companies"
                    value={values.audience || ""}
                    onChange={(e) => set("audience", e.target.value)}
                    data-testid="blog-input-audience"
                />
            </Field>
            <Field label="Desired Tone" htmlFor="tone">
                <Input
                    id="tone"
                    placeholder="e.g. Professional & Authoritative"
                    value={values.tone || ""}
                    onChange={(e) => set("tone", e.target.value)}
                    data-testid="blog-input-tone"
                />
            </Field>
            <Field label="Primary CTA" htmlFor="cta">
                <Input
                    id="cta"
                    placeholder="e.g. Book a free 30-minute route audit"
                    value={values.cta || ""}
                    onChange={(e) => set("cta", e.target.value)}
                    data-testid="blog-input-cta"
                />
            </Field>
            <Field label="Additional Notes (optional)" htmlFor="notes">
                <Textarea
                    id="notes"
                    rows={3}
                    placeholder="Key stats, internal links, banned phrases…"
                    value={values.notes || ""}
                    onChange={(e) => set("notes", e.target.value)}
                    data-testid="blog-input-notes"
                />
            </Field>
        </div>
    );
}

export function EmailForm({ values, onChange }) {
    const set = (k, v) => onChange({ ...values, [k]: v });
    return (
        <div className="space-y-4">
            <Field label="Campaign Goal" htmlFor="goal">
                <Input
                    id="goal"
                    placeholder="e.g. Onboarding new trial users"
                    value={values.goal || ""}
                    onChange={(e) => set("goal", e.target.value)}
                    data-testid="email-input-goal"
                />
            </Field>
            <Field label="Audience Segment" htmlFor="audience">
                <Input
                    id="audience"
                    placeholder="e.g. Freelance designers on 14-day trial"
                    value={values.audience || ""}
                    onChange={(e) => set("audience", e.target.value)}
                    data-testid="email-input-audience"
                />
            </Field>
            <Field label="Number of Emails" htmlFor="num_emails">
                <Select
                    value={String(values.num_emails || 3)}
                    onValueChange={(v) => set("num_emails", parseInt(v, 10))}
                >
                    <SelectTrigger
                        className="bg-[hsl(240_10%_10%)] border-border"
                        data-testid="email-input-num_emails"
                    >
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {[2, 3, 4, 5, 6, 7].map((n) => (
                            <SelectItem key={n} value={String(n)}>
                                {n} emails
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </Field>
            <Field label="Additional Notes (optional)" htmlFor="notes">
                <Textarea
                    id="notes"
                    rows={3}
                    placeholder="Specific offers, links, social proof to mention…"
                    value={values.notes || ""}
                    onChange={(e) => set("notes", e.target.value)}
                    data-testid="email-input-notes"
                />
            </Field>
        </div>
    );
}

export function SocialForm({ values, onChange }) {
    const set = (k, v) => onChange({ ...values, [k]: v });
    return (
        <div className="space-y-4">
            <Field label="Platform" htmlFor="platform">
                <Select
                    value={values.platform || "LinkedIn"}
                    onValueChange={(v) => set("platform", v)}
                >
                    <SelectTrigger
                        className="bg-[hsl(240_10%_10%)] border-border"
                        data-testid="social-input-platform"
                    >
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {["LinkedIn", "Twitter/X", "Instagram", "Facebook"].map((p) => (
                            <SelectItem key={p} value={p}>
                                {p}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </Field>
            <Field label="Core Message / Link to Promote" htmlFor="message">
                <Textarea
                    id="message"
                    rows={3}
                    placeholder="e.g. Announcing our new AI feedback dashboard"
                    value={values.message || ""}
                    onChange={(e) => set("message", e.target.value)}
                    data-testid="social-input-message"
                />
            </Field>
            <Field label="Tone" htmlFor="tone">
                <Input
                    id="tone"
                    placeholder="e.g. Witty + Confident"
                    value={values.tone || ""}
                    onChange={(e) => set("tone", e.target.value)}
                    data-testid="social-input-tone"
                />
            </Field>
            <Field label="Additional Notes (optional)" htmlFor="notes">
                <Textarea
                    id="notes"
                    rows={2}
                    value={values.notes || ""}
                    onChange={(e) => set("notes", e.target.value)}
                    data-testid="social-input-notes"
                />
            </Field>
        </div>
    );
}

export function AdForm({ values, onChange }) {
    const set = (k, v) => onChange({ ...values, [k]: v });
    return (
        <div className="space-y-4">
            <Field label="Ad Platform" htmlFor="platform">
                <Select
                    value={values.platform || "Google Ads"}
                    onValueChange={(v) => set("platform", v)}
                >
                    <SelectTrigger
                        className="bg-[hsl(240_10%_10%)] border-border"
                        data-testid="ad-input-platform"
                    >
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {["Google Ads", "Meta Ads", "LinkedIn Ads"].map((p) => (
                            <SelectItem key={p} value={p}>
                                {p}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </Field>
            <Field label="Product / Service" htmlFor="product">
                <Input
                    id="product"
                    placeholder="e.g. FitForge — 15-minute at-home strength app"
                    value={values.product || ""}
                    onChange={(e) => set("product", e.target.value)}
                    data-testid="ad-input-product"
                />
            </Field>
            <Field label="Value Proposition" htmlFor="value_prop">
                <Textarea
                    id="value_prop"
                    rows={2}
                    placeholder="e.g. Build real strength in 15 minutes a day, no gym required"
                    value={values.value_prop || ""}
                    onChange={(e) => set("value_prop", e.target.value)}
                    data-testid="ad-input-value_prop"
                />
            </Field>
            <Field label="Target Audience" htmlFor="audience">
                <Input
                    id="audience"
                    placeholder="e.g. Busy professionals 28-45"
                    value={values.audience || ""}
                    onChange={(e) => set("audience", e.target.value)}
                    data-testid="ad-input-audience"
                />
            </Field>
            <Field label="Number of Variations" htmlFor="num_variations">
                <Select
                    value={String(values.num_variations || 3)}
                    onValueChange={(v) => set("num_variations", parseInt(v, 10))}
                >
                    <SelectTrigger
                        className="bg-[hsl(240_10%_10%)] border-border"
                        data-testid="ad-input-num_variations"
                    >
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {[3, 4, 5].map((n) => (
                            <SelectItem key={n} value={String(n)}>
                                {n} variations
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </Field>
            <Field label="Additional Notes (optional)" htmlFor="notes">
                <Textarea
                    id="notes"
                    rows={2}
                    value={values.notes || ""}
                    onChange={(e) => set("notes", e.target.value)}
                    data-testid="ad-input-notes"
                />
            </Field>
        </div>
    );
}

export function LandingForm({ values, onChange }) {
    const set = (k, v) => onChange({ ...values, [k]: v });
    return (
        <div className="space-y-4">
            <Field label="Product Features" htmlFor="features">
                <Textarea
                    id="features"
                    rows={3}
                    placeholder="e.g. Auto-imports bank txns; AI categorization; one-click tax report"
                    value={values.features || ""}
                    onChange={(e) => set("features", e.target.value)}
                    data-testid="landing-input-features"
                />
            </Field>
            <Field label="Audience" htmlFor="audience">
                <Input
                    id="audience"
                    placeholder="e.g. Small business owners (under 10 employees)"
                    value={values.audience || ""}
                    onChange={(e) => set("audience", e.target.value)}
                    data-testid="landing-input-audience"
                />
            </Field>
            <Field label="Goal" htmlFor="goal">
                <Input
                    id="goal"
                    placeholder="e.g. Free trial signup"
                    value={values.goal || ""}
                    onChange={(e) => set("goal", e.target.value)}
                    data-testid="landing-input-goal"
                />
            </Field>
            <Field label="Additional Notes (optional)" htmlFor="notes">
                <Textarea
                    id="notes"
                    rows={2}
                    value={values.notes || ""}
                    onChange={(e) => set("notes", e.target.value)}
                    data-testid="landing-input-notes"
                />
            </Field>
        </div>
    );
}

export function CaseStudyForm({ values, onChange }) {
    const set = (k, v) => onChange({ ...values, [k]: v });
    return (
        <div className="space-y-4">
            <Field label="Client / Project" htmlFor="client">
                <Input
                    id="client"
                    placeholder="e.g. Acme Retail"
                    value={values.client || ""}
                    onChange={(e) => set("client", e.target.value)}
                    data-testid="case-input-client"
                />
            </Field>
            <Field label="Client Problem" htmlFor="problem">
                <Textarea
                    id="problem"
                    rows={3}
                    placeholder="Describe the situation and pain points"
                    value={values.problem || ""}
                    onChange={(e) => set("problem", e.target.value)}
                    data-testid="case-input-problem"
                />
            </Field>
            <Field label="Solution Provided" htmlFor="solution">
                <Textarea
                    id="solution"
                    rows={3}
                    placeholder="What did your team deliver and how?"
                    value={values.solution || ""}
                    onChange={(e) => set("solution", e.target.value)}
                    data-testid="case-input-solution"
                />
            </Field>
            <Field label="Measurable Results" htmlFor="results">
                <Textarea
                    id="results"
                    rows={3}
                    placeholder="e.g. 99.99% uptime, 62% lower infra cost, ..."
                    value={values.results || ""}
                    onChange={(e) => set("results", e.target.value)}
                    data-testid="case-input-results"
                />
            </Field>
            <Field label="Additional Notes (optional)" htmlFor="notes">
                <Textarea
                    id="notes"
                    rows={2}
                    value={values.notes || ""}
                    onChange={(e) => set("notes", e.target.value)}
                    data-testid="case-input-notes"
                />
            </Field>
        </div>
    );
}

export const FORM_BY_CHANNEL = {
    blog: BlogForm,
    email: EmailForm,
    social: SocialForm,
    ad: AdForm,
    "landing-page": LandingForm,
    "case-study": CaseStudyForm,
};

export const DEFAULTS_BY_CHANNEL = {
    blog: { topic: "", audience: "", tone: "", cta: "", notes: "" },
    email: { goal: "", audience: "", num_emails: 3, notes: "" },
    social: { platform: "LinkedIn", message: "", tone: "", notes: "" },
    ad: {
        platform: "Google Ads",
        product: "",
        value_prop: "",
        audience: "",
        num_variations: 3,
        notes: "",
    },
    "landing-page": { features: "", audience: "", goal: "", notes: "" },
    "case-study": {
        client: "",
        problem: "",
        solution: "",
        results: "",
        notes: "",
    },
};
