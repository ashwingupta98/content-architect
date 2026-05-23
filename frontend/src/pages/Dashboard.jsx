import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { TopBar } from "@/components/layout/TopBar";
import { Button } from "@/components/ui/button";
import { CHANNEL_ORDER, getChannel } from "@/lib/channels";
import { getStats, getRecent } from "@/lib/api";
import { ChannelBadge, StatusBadge } from "@/components/common/ChannelBadge";
import { formatRelative, stripMarkdown, truncate } from "@/lib/format";
import { ArrowUpRight, Sparkles, Target, TrendingUp, Palette } from "lucide-react";

function KpiCard({ label, value, target, channel, testid }) {
    const ch = channel ? getChannel(channel) : null;
    return (
        <div
            className="relative overflow-hidden rounded-2xl border border-border bg-[hsl(240_12%_8%)] p-5 hover:shadow-[var(--shadow-elev-2)] transition-shadow"
            data-testid={testid}
        >
            {ch && (
                <div
                    className="absolute left-0 top-5 bottom-5 w-[3px] rounded-full"
                    style={{ backgroundColor: ch.accentHex }}
                />
            )}
            <div className="flex items-center justify-between mb-3">
                <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground font-semibold">
                    {label}
                </div>
                {ch && (
                    <div
                        className={`size-7 rounded-md flex items-center justify-center ${ch.bgClass} border ${ch.borderClass}`}
                    >
                        <ch.Icon className={`size-3.5 ${ch.textClass}`} />
                    </div>
                )}
            </div>
            <div className="font-display text-4xl font-semibold tracking-[-0.03em] leading-none">
                {value}
            </div>
            {target && (
                <div className="mt-2 text-xs text-muted-foreground">{target}</div>
            )}
        </div>
    );
}

function QuickLaunchTile({ channelKey }) {
    const ch = getChannel(channelKey);
    const Icon = ch.Icon;
    return (
        <Link
            to={`/generate/${channelKey}`}
            className="group relative overflow-hidden rounded-2xl border border-border bg-[hsl(240_12%_8%)] p-5 hover:shadow-[var(--shadow-elev-2)] hover:border-[hsl(var(--border))] transition-all"
            data-testid={`quick-launch-generate-${channelKey}`}
        >
            <div
                className="absolute -top-16 -right-16 size-40 rounded-full blur-3xl opacity-25 group-hover:opacity-40 transition-opacity"
                style={{ backgroundColor: ch.accentHex }}
            />
            <div className="relative">
                <div
                    className={`size-10 rounded-xl flex items-center justify-center ${ch.bgClass} border ${ch.borderClass} mb-3"`}
                >
                    <Icon className={`size-5 ${ch.textClass}`} />
                </div>
                <div className="font-display text-base font-semibold tracking-tight mb-1">
                    {ch.fullName}
                </div>
                <div className="text-xs text-muted-foreground leading-relaxed mb-3">
                    {ch.description}
                </div>
                <div className="flex items-center justify-between text-[11px]">
                    <span className="text-muted-foreground uppercase tracking-[0.14em] font-semibold">
                        {ch.target}
                    </span>
                    <span
                        className="size-6 rounded-md bg-[hsl(240_10%_12%)] border border-border flex items-center justify-center group-hover:bg-[hsl(240_10%_16%)] transition-colors"
                    >
                        <ArrowUpRight className="size-3" />
                    </span>
                </div>
            </div>
        </Link>
    );
}

export default function Dashboard() {
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);
    const [recent, setRecent] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;
        Promise.all([getStats(), getRecent(8)])
            .then(([s, r]) => {
                if (!mounted) return;
                setStats(s);
                setRecent(r);
            })
            .catch(() => {})
            .finally(() => mounted && setLoading(false));
        return () => {
            mounted = false;
        };
    }, []);

    return (
        <>
            <TopBar title="Dashboard" subtitle="Output volume & recent generations" />
            <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-10 hero-glow" data-testid="dashboard-page">
                <div className="max-w-[1280px] mx-auto space-y-8">
                    <section className="relative">
                        <div className="max-w-3xl">
                            <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-[hsl(240_10%_10%)] px-3 py-1 text-[11px] uppercase tracking-[0.18em] font-semibold text-muted-foreground mb-4">
                                <Sparkles className="size-3 text-[hsl(190_95%_70%)]" />
                                Powered by Claude Sonnet 4.5
                            </div>
                            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-[-0.03em] mb-3">
                                Ship a full multi‑channel{" "}
                                <span className="bg-gradient-to-r from-[hsl(190_95%_60%)] via-[hsl(315_100%_70%)] to-[hsl(44_100%_64%)] bg-clip-text text-transparent">
                                    campaign
                                </span>{" "}
                                in minutes.
                            </h1>
                            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
                                Generate brand‑consistent, conversion‑tuned content across blogs, emails, social, ads, landing pages and case studies. Track output, edit, regenerate, and analyze performance — all in one workspace.
                            </p>
                            <div className="mt-5 flex flex-wrap gap-2">
                                <Button
                                    onClick={() => navigate("/generate/blog")}
                                    className="bg-gradient-to-r from-[hsl(190_95%_55%)] to-[hsl(315_100%_65%)] text-[hsl(240_12%_6%)] hover:opacity-95 font-semibold shadow-[0_8px_30px_-10px_hsl(315_100%_65%/0.5)]"
                                    data-testid="dashboard-cta-generate"
                                >
                                    <Sparkles className="size-4 mr-1.5" /> Start a generation
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => navigate("/brand-profiles")}
                                    className="border-border bg-[hsl(240_10%_10%)]"
                                    data-testid="dashboard-cta-brand"
                                >
                                    <Palette className="size-4 mr-1.5" /> Manage brand voices
                                </Button>
                            </div>
                        </div>
                    </section>

                    <section>
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em]">
                                Output volume vs targets
                            </h2>
                            <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                                <Target className="size-3.5" /> Live
                            </div>
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <KpiCard
                                label="Total content"
                                value={stats?.total_content ?? (loading ? "—" : 0)}
                                target="All time"
                                testid="dashboard-kpi-total"
                            />
                            <KpiCard
                                label="Blogs / month"
                                value={stats?.targets?.blog_month?.current ?? (loading ? "—" : 0)}
                                target={`Target: ${stats?.targets?.blog_month?.min || 8}–${stats?.targets?.blog_month?.max || 12}`}
                                channel="blog"
                                testid="dashboard-kpi-blogs"
                            />
                            <KpiCard
                                label="Emails / week"
                                value={stats?.targets?.email_week?.current ?? (loading ? "—" : 0)}
                                target="Target: weekly campaigns"
                                channel="email"
                                testid="dashboard-kpi-emails"
                            />
                            <KpiCard
                                label="Social / day"
                                value={stats?.targets?.social_day?.current ?? (loading ? "—" : 0)}
                                target="Target: daily posts"
                                channel="social"
                                testid="dashboard-kpi-social"
                            />
                        </div>
                    </section>

                    <section>
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em]">
                                Quick launch
                            </h2>
                            <div className="text-xs text-muted-foreground">Pick a workflow</div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {CHANNEL_ORDER.map((c) => (
                                <QuickLaunchTile key={c} channelKey={c} />
                            ))}
                        </div>
                    </section>

                    <section>
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em]">
                                Recent generations
                            </h2>
                            <Link
                                to="/library"
                                className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                                data-testid="dashboard-view-library"
                            >
                                View all <ArrowUpRight className="size-3" />
                            </Link>
                        </div>
                        {recent.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-border bg-[hsl(240_12%_8%)] p-8 text-center">
                                <div className="font-display text-base font-semibold mb-1">
                                    No content yet
                                </div>
                                <div className="text-sm text-muted-foreground mb-4">
                                    Launch a workflow above to generate your first piece.
                                </div>
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-border bg-[hsl(240_12%_8%)] overflow-hidden">
                                <ul className="divide-y divide-border">
                                    {recent.map((p) => (
                                        <li key={p.id}>
                                            <Link
                                                to={`/library/${p.id}`}
                                                className="flex items-center gap-4 px-4 sm:px-5 py-3 hover:bg-[hsl(240_10%_10%)] transition-colors"
                                                data-testid={`recent-item-${p.id}`}
                                            >
                                                <div className="flex items-center gap-2 min-w-0 flex-1">
                                                    <ChannelBadge channel={p.channel} />
                                                    <div className="min-w-0">
                                                        <div className="text-sm font-medium truncate">
                                                            {p.title}
                                                        </div>
                                                        <div className="text-[11px] text-muted-foreground truncate">
                                                            {truncate(stripMarkdown(p.body), 80)}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="hidden sm:block">
                                                    <StatusBadge status={p.status || "draft"} />
                                                </div>
                                                <div className="text-[11px] text-muted-foreground whitespace-nowrap">
                                                    {formatRelative(p.created_at)}
                                                </div>
                                                <ArrowUpRight className="size-3.5 text-muted-foreground shrink-0" />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </>
    );
}
