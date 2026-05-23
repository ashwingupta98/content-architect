import React from "react";
import { Calendar as CalendarIcon, Hash, Clock, Tag } from "lucide-react";

export function CalendarBlock({ calendar, channel }) {
    if (!calendar) return null;
    const items = [
        { key: "title", label: "Title", icon: Tag },
        { key: "channel", label: "Channel", icon: Hash },
        { key: "recommended_publish_date", label: "Publish Date", icon: CalendarIcon },
        { key: "status", label: "Status", icon: Clock },
    ];
    return (
        <div
            className="rounded-2xl border border-border bg-[hsl(240_12%_9%)] p-4 shadow-[var(--shadow-elev-1)] relative overflow-hidden"
            data-testid="content-calendar-block"
        >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[hsl(190_95%_55%)] via-[hsl(315_100%_65%)] to-[hsl(44_100%_64%)]" />
            <div className="flex items-center gap-2 mb-3">
                <CalendarIcon className="size-4 text-[hsl(190_95%_70%)]" />
                <div className="font-display font-semibold text-sm tracking-tight">
                    Content Calendar
                </div>
                <div className="ml-auto text-[10px] uppercase tracking-[0.16em] text-muted-foreground font-medium">
                    copy‑ready
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                {items.map(({ key, label, icon: Icon }) => (
                    <div
                        key={key}
                        className="flex items-start gap-2 px-3 py-2 rounded-lg bg-[hsl(240_10%_11%)] border border-border"
                        data-testid={`calendar-item-${key}`}
                    >
                        <Icon className="size-3.5 mt-0.5 text-muted-foreground shrink-0" />
                        <div className="min-w-0">
                            <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-semibold">
                                {label}
                            </div>
                            <div className="text-[13px] font-medium truncate">
                                {calendar[key] || "—"}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
