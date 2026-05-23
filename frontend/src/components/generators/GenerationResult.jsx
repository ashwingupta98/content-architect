import React, { useState } from "react";
import { Copy, Save, RefreshCw, FileEdit, Trash2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Markdown } from "@/components/common/Markdown";
import { CalendarBlock } from "@/components/common/CalendarBlock";
import { ChannelBadge } from "@/components/common/ChannelBadge";
import { toast } from "sonner";

export function GenerationResult({
    result,
    channel,
    onRegenerate,
    onEdit,
    onDelete,
    regenerating,
}) {
    const [copied, setCopied] = useState(false);
    if (!result) return null;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(result.raw || result.body);
            setCopied(true);
            toast.success("Copied to clipboard");
            setTimeout(() => setCopied(false), 1800);
        } catch (e) {
            toast.error("Copy failed");
        }
    };

    return (
        <div className="space-y-4" data-testid="generation-result">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                    <ChannelBadge channel={channel} />
                    <div className="font-display text-base sm:text-lg font-semibold truncate" data-testid="generation-result-title">
                        {result.title}
                    </div>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={handleCopy}
                        data-testid="content-copy-button"
                        className="border-border bg-[hsl(240_10%_10%)]"
                    >
                        {copied ? (
                            <>
                                <Check className="size-3.5 mr-1" /> Copied
                            </>
                        ) : (
                            <>
                                <Copy className="size-3.5 mr-1" /> Copy
                            </>
                        )}
                    </Button>
                    {onEdit && (
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={onEdit}
                            data-testid="content-edit-button"
                            className="border-border bg-[hsl(240_10%_10%)]"
                        >
                            <FileEdit className="size-3.5 mr-1" /> Edit
                        </Button>
                    )}
                    {onRegenerate && (
                        <Button
                            size="sm"
                            onClick={onRegenerate}
                            disabled={regenerating}
                            data-testid="content-regenerate-button"
                            className="bg-gradient-to-r from-[hsl(190_95%_55%)] to-[hsl(315_100%_65%)] text-[hsl(240_12%_6%)] hover:opacity-95 font-semibold"
                        >
                            <RefreshCw
                                className={`size-3.5 mr-1 ${regenerating ? "animate-spin" : ""}`}
                            />
                            Regenerate
                        </Button>
                    )}
                    {onDelete && (
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={onDelete}
                            data-testid="content-delete-button"
                            className="border-border bg-[hsl(240_10%_10%)] text-destructive hover:text-destructive"
                        >
                            <Trash2 className="size-3.5" />
                        </Button>
                    )}
                </div>
            </div>

            {result.calendar && (
                <CalendarBlock calendar={result.calendar} channel={channel} />
            )}

            {result.meta && (result.meta.meta_title || result.meta.meta_description) && (
                <div
                    className="rounded-2xl border border-border bg-[hsl(240_12%_9%)] p-4"
                    data-testid="seo-meta-block"
                >
                    <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground font-semibold mb-2">
                        SEO Meta
                    </div>
                    {result.meta.meta_title && (
                        <div className="mb-1.5">
                            <span className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground mr-2">
                                Title:
                            </span>
                            <span className="text-sm font-medium">{result.meta.meta_title}</span>
                        </div>
                    )}
                    {result.meta.meta_description && (
                        <div>
                            <span className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground mr-2">
                                Description:
                            </span>
                            <span className="text-sm">{result.meta.meta_description}</span>
                        </div>
                    )}
                </div>
            )}

            <div className="rounded-2xl border border-border bg-[hsl(240_12%_8%)] p-5 sm:p-7">
                <Markdown>{result.body}</Markdown>
            </div>
        </div>
    );
}
