import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    Sparkles,
    Library,
    Palette,
    LineChart,
    Zap,
} from "lucide-react";
import { CHANNEL_ORDER, getChannel } from "@/lib/channels";

const NAV = [
    { to: "/", label: "Dashboard", icon: LayoutDashboard, testid: "sidebar-nav-dashboard" },
    { to: "/library", label: "Content Library", icon: Library, testid: "sidebar-nav-library" },
    { to: "/brand-profiles", label: "Brand Profiles", icon: Palette, testid: "sidebar-nav-brand-profiles" },
    { to: "/performance-review", label: "Performance Review", icon: LineChart, testid: "sidebar-nav-performance" },
];

export function Sidebar() {
    const location = useLocation();
    return (
        <aside
            className="hidden lg:flex flex-col w-[280px] shrink-0 border-r border-border bg-[hsl(240_12%_5%)] sticky top-0 h-screen"
            data-testid="app-sidebar"
        >
            <div className="px-6 py-6 border-b border-border">
                <div className="flex items-center gap-2.5">
                    <div className="size-9 rounded-xl bg-gradient-to-br from-[hsl(190_95%_55%)] to-[hsl(315_100%_65%)] flex items-center justify-center shadow-[0_0_25px_-5px_hsl(315_100%_65%/0.6)]">
                        <Zap className="size-5 text-[hsl(240_12%_6%)]" strokeWidth={2.5} />
                    </div>
                    <div>
                        <div className="font-display font-semibold text-[15px] tracking-tight leading-tight">
                            Omni‑Channel
                        </div>
                        <div className="text-[11px] text-muted-foreground uppercase tracking-[0.18em] font-medium">
                            Content Architect
                        </div>
                    </div>
                </div>
            </div>

            <nav className="px-3 py-4 space-y-1">
                {NAV.map(({ to, label, icon: Icon, testid }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to === "/"}
                        data-testid={testid}
                        className={({ isActive }) =>
                            `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                                isActive
                                    ? "bg-[hsl(var(--accent))] text-foreground border border-border"
                                    : "text-muted-foreground hover:text-foreground hover:bg-[hsl(var(--accent))]"
                            }`
                        }
                    >
                        <Icon className="size-4" />
                        <span className="font-medium">{label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="px-3 mt-2">
                <div className="px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-semibold flex items-center gap-1.5">
                    <Sparkles className="size-3" />
                    Generators
                </div>
                <div className="space-y-1">
                    {CHANNEL_ORDER.map((key) => {
                        const ch = getChannel(key);
                        const Icon = ch.Icon;
                        const isActive = location.pathname === `/generate/${key}`;
                        return (
                            <NavLink
                                key={key}
                                to={`/generate/${key}`}
                                data-testid={`sidebar-nav-generate-${key}`}
                                className={`group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                                    isActive
                                        ? "bg-[hsl(var(--accent))] text-foreground border border-border"
                                        : "text-muted-foreground hover:text-foreground hover:bg-[hsl(var(--accent))]"
                                }`}
                            >
                                <span
                                    className={`size-5 rounded-md flex items-center justify-center ${ch.bgClass} border ${ch.borderClass}`}
                                >
                                    <Icon className={`size-3 ${ch.textClass}`} />
                                </span>
                                <span className="font-medium">{ch.name}</span>
                            </NavLink>
                        );
                    })}
                </div>
            </div>

            <div className="mt-auto px-4 py-4 border-t border-border">
                <div className="rounded-xl border border-border bg-[hsl(240_10%_10%)] p-3">
                    <div className="font-display text-sm font-semibold mb-1">Powered by Claude Sonnet 4.5</div>
                    <div className="text-xs text-muted-foreground leading-relaxed">
                        Brand-consistent, conversion-tuned content across every channel.
                    </div>
                </div>
            </div>
        </aside>
    );
}
