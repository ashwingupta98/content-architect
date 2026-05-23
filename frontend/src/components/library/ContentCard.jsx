import React from "react";
import { Link } from "react-router-dom";
import { ChannelBadge, StatusBadge } from "@/components/common/ChannelBadge";
import { formatRelative, stripMarkdown, truncate } from "@/lib/format";
import { getChannel } from "@/lib/channels";
import { ArrowUpRight } from "lucide-react";

export function ContentCard({ piece }) {
    const ch = getChannel(piece.channel);
    return (
        <Link
            to={`/library/${piece.id}`}
            className="group rounded-2xl border border-border bg-[hsl(240_12%_8%)] p-5 hover:border-[hsl(var(--border))] transition-shadow transition-colors hover:shadow-[var(--shadow-elev-2)] relative overflow-hidden block"
            data-testid={`content-card-${piece.id}`}
        >
            <div
                className="absolute left-0 top-5 bottom-5 w-[3px] rounded-full"
                style={{ backgroundColor: ch.accentHex }}
            />
            <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 flex-wrap">
                    <ChannelBadge channel={piece.channel} />
                    {piece.platform && (
                        <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground font-semibold">
                            {piece.platform}
                        </span>
                    )}
                </div>
                <StatusBadge status={piece.status || "draft"} />
            </div>
            <div
                className="font-display text-base font-semibold leading-snug tracking-tight mb-1.5 line-clamp-2"
                data-testid={`content-card-title-${piece.id}`}
            >
                {piece.title}
            </div>
            <div className="text-sm text-muted-foreground line-clamp-3 leading-relaxed mb-4">
                {truncate(stripMarkdown(piece.body), 180)}
            </div>
            <div className="flex items-center justify-between">
                <div className="text-[11px] text-muted-foreground">
                    {formatRelative(piece.updated_at || piece.created_at)}
                </div>
                <div className="size-7 rounded-md bg-[hsl(240_10%_12%)] border border-border flex items-center justify-center group-hover:bg-[hsl(240_10%_16%)] transition-colors">
                    <ArrowUpRight className="size-3.5" />
                </div>
            </div>
        </Link>
    );
}
