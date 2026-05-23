import React from "react";
import { getChannel } from "@/lib/channels";

export function ChannelBadge({ channel, className = "", showIcon = true }) {
    const ch = getChannel(channel);
    const Icon = ch.Icon;
    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] border ${ch.bgClass} ${ch.textClass} ${ch.borderClass} ${className}`}
            data-testid={`channel-badge-${channel}`}
        >
            {showIcon && <Icon className="size-3" />}
            {ch.name}
        </span>
    );
}

export function StatusBadge({ status }) {
    const map = {
        draft: {
            cls: "bg-[hsl(240_10%_14%)] text-[hsl(240_6%_78%)] border-border",
            label: "Draft",
        },
        ready: {
            cls: "bg-[hsl(44_100%_64%/0.14)] text-[hsl(44_100%_74%)] border-[hsl(44_100%_64%/0.25)]",
            label: "Ready",
        },
        scheduled: {
            cls: "bg-[hsl(190_95%_55%/0.14)] text-[hsl(190_95%_70%)] border-[hsl(190_95%_55%/0.25)]",
            label: "Scheduled",
        },
        published: {
            cls: "bg-[hsl(88_100%_70%/0.14)] text-[hsl(88_100%_78%)] border-[hsl(88_100%_70%/0.25)]",
            label: "Published",
        },
    };
    const s = map[status] || map.draft;
    return (
        <span
            className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] border ${s.cls}`}
            data-testid={`status-badge-${status}`}
        >
            {s.label}
        </span>
    );
}
