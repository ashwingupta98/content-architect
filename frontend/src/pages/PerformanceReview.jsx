import React, { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { LineChart, Sparkles } from "lucide-react";
import { Markdown } from "@/components/common/Markdown";
import { analyzePerformance } from "@/lib/api";
import { GenerationLoader } from "@/components/common/GenerationLoader";
import { toast } from "sonner";

const SAMPLE = `- Email Campaign A (Onboarding): Open Rate 22%, CTR 2.1%, Conversion 0.6%
- Email Campaign B (Re-engagement): Open Rate 14%, CTR 0.9%, Conversion 0.2%
- Blog Post "Top 5 Logistics Trends": 8,200 sessions, Bounce Rate 71%, Avg Time on Page 0:48
- LinkedIn Post Series (5 posts): Avg engagement rate 3.4%, 412 clicks total
- Google Ads Campaign: CTR 4.2%, CPC $1.85, Conversion Rate 2.8%`;

export default function PerformanceReview() {
    const [metrics, setMetrics] = useState("");
    const [analysis, setAnalysis] = useState("");
    const [loading, setLoading] = useState(false);

    const handleAnalyze = async () => {
        if (!metrics.trim()) {
            toast.error("Please paste your metrics first.");
            return;
        }
        setLoading(true);
        setAnalysis("");
        try {
            const res = await analyzePerformance({ metrics, save: true });
            setAnalysis(res.analysis_markdown);
            toast.success("Analysis ready");
        } catch (e) {
            const detail = e?.response?.data?.detail || "Analysis failed";
            toast.error(detail);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <TopBar
                title="Performance Review"
                subtitle="Paste your metrics, get A/B test suggestions & next-step actions"
            />
            <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8" data-testid="performance-page">
                <div className="max-w-[1280px] mx-auto grid lg:grid-cols-[minmax(0,460px),1fr] gap-6">
                    <aside className="space-y-4">
                        <div className="rounded-2xl border border-border bg-[hsl(240_12%_8%)] p-4 space-y-3">
                            <div className="flex items-center gap-2">
                                <LineChart className="size-4 text-[hsl(190_95%_70%)]" />
                                <div className="font-display font-semibold text-sm tracking-tight">
                                    Paste your monthly metrics
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                                    Metrics (free-form text)
                                </Label>
                                <Textarea
                                    rows={14}
                                    placeholder={SAMPLE}
                                    value={metrics}
                                    onChange={(e) => setMetrics(e.target.value)}
                                    className="font-mono text-[13px] leading-relaxed bg-[hsl(240_10%_10%)]"
                                    data-testid="performance-metrics-input"
                                />
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <Button
                                    onClick={handleAnalyze}
                                    disabled={loading || !metrics.trim()}
                                    className="bg-gradient-to-r from-[hsl(190_95%_55%)] to-[hsl(315_100%_65%)] text-[hsl(240_12%_6%)] hover:opacity-95 font-semibold flex-1"
                                    data-testid="performance-analyze-button"
                                >
                                    <Sparkles className="size-4 mr-1.5" />
                                    {loading ? "Analyzing…" : "Run analysis"}
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => setMetrics(SAMPLE)}
                                    className="border-border bg-[hsl(240_10%_10%)]"
                                    data-testid="performance-sample-button"
                                >
                                    Use sample
                                </Button>
                            </div>
                        </div>
                    </aside>
                    <section className="min-w-0">
                        {loading && <GenerationLoader visible={true} />}
                        {!loading && !analysis && (
                            <div
                                className="rounded-2xl border border-dashed border-border bg-[hsl(240_12%_8%)] p-10 sm:p-12 text-center relative overflow-hidden"
                                data-testid="performance-empty"
                            >
                                <div className="absolute -top-24 -right-24 size-64 rounded-full bg-[hsl(190_95%_55%/0.12)] blur-3xl pointer-events-none" />
                                <div className="relative">
                                    <div className="mx-auto size-12 rounded-2xl bg-[hsl(190_95%_55%/0.14)] border border-[hsl(190_95%_55%/0.3)] flex items-center justify-center mb-4">
                                        <LineChart className="size-5 text-[hsl(190_95%_70%)]" />
                                    </div>
                                    <div className="font-display text-xl sm:text-2xl font-semibold tracking-tight mb-1.5">
                                        Performance analyst mode
                                    </div>
                                    <div className="text-sm text-muted-foreground max-w-md mx-auto">
                                        Paste open rates, CTRs, bounce rates and conversion numbers. Claude will identify top performers, underperformers, suggest A/B tests, and recommend next actions.
                                    </div>
                                </div>
                            </div>
                        )}
                        {!loading && analysis && (
                            <div
                                className="rounded-2xl border border-border bg-[hsl(240_12%_8%)] p-5 sm:p-7"
                                data-testid="performance-analysis"
                            >
                                <Markdown>{analysis}</Markdown>
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </>
    );
}
