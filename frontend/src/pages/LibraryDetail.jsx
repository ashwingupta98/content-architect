import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { TopBar } from "@/components/layout/TopBar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trash2, FileEdit, RefreshCw, Copy, Check } from "lucide-react";
import {
    getContent,
    updateContent,
    deleteContent,
    regenerateContent,
} from "@/lib/api";
import { Markdown } from "@/components/common/Markdown";
import { CalendarBlock } from "@/components/common/CalendarBlock";
import { ChannelBadge, StatusBadge } from "@/components/common/ChannelBadge";
import { toast } from "sonner";
import { ContentEditDialog } from "@/components/library/ContentEditDialog";
import { formatDate } from "@/lib/format";

export default function LibraryDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [piece, setPiece] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editOpen, setEditOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [regenerating, setRegenerating] = useState(false);
    const [copied, setCopied] = useState(false);

    const fetchPiece = async () => {
        setLoading(true);
        try {
            const data = await getContent(id);
            setPiece(data);
        } catch (e) {
            toast.error("Failed to load content");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPiece();
        // eslint-disable-next-line
    }, [id]);

    const handleSave = async (form) => {
        setSaving(true);
        try {
            const updated = await updateContent(id, {
                title: form.title,
                body: form.body,
                status: form.status,
                publish_date: form.publish_date || null,
            });
            setPiece(updated);
            setEditOpen(false);
            toast.success("Saved");
        } catch (e) {
            toast.error("Save failed");
        } finally {
            setSaving(false);
        }
    };

    const handleRegenerate = async () => {
        if (!piece) return;
        setRegenerating(true);
        try {
            const updated = await regenerateContent(id);
            setPiece(updated);
            toast.success("Regenerated with same inputs");
        } catch (e) {
            const detail = e?.response?.data?.detail || "Regenerate failed";
            toast.error(detail);
        } finally {
            setRegenerating(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm("Delete this piece permanently?")) return;
        try {
            await deleteContent(id);
            toast.success("Deleted");
            navigate("/library");
        } catch (e) {
            toast.error("Delete failed");
        }
    };

    const handleCopy = async () => {
        if (!piece) return;
        try {
            const text = piece.body + (piece.calendar?.raw ? "\n\n" + piece.calendar.raw : "");
            await navigator.clipboard.writeText(text);
            setCopied(true);
            toast.success("Copied to clipboard");
            setTimeout(() => setCopied(false), 1800);
        } catch {
            toast.error("Copy failed");
        }
    };

    return (
        <>
            <TopBar
                title={piece?.title || "Content"}
                subtitle={piece ? `Updated ${formatDate(piece.updated_at)}` : "—"}
                action={
                    <Button
                        variant="outline"
                        onClick={() => navigate("/library")}
                        className="border-border bg-[hsl(240_10%_10%)] hidden sm:inline-flex"
                        data-testid="library-detail-back"
                    >
                        <ArrowLeft className="size-3.5 mr-1" /> Library
                    </Button>
                }
            />
            <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8" data-testid="library-detail-page">
                <div className="max-w-[1100px] mx-auto space-y-4">
                    {loading || !piece ? (
                        <div className="rounded-2xl border border-border bg-[hsl(240_12%_8%)] p-6 shimmer h-96" />
                    ) : (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2 flex-wrap min-w-0">
                                    <ChannelBadge channel={piece.channel} />
                                    {piece.platform && (
                                        <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground font-semibold">
                                            {piece.platform}
                                        </span>
                                    )}
                                    <StatusBadge status={piece.status || "draft"} />
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={handleCopy}
                                        data-testid="content-detail-copy"
                                        className="border-border bg-[hsl(240_10%_10%)]"
                                    >
                                        {copied ? <><Check className="size-3.5 mr-1" /> Copied</> : <><Copy className="size-3.5 mr-1" /> Copy</>}
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => setEditOpen(true)}
                                        data-testid="content-detail-edit"
                                        className="border-border bg-[hsl(240_10%_10%)]"
                                    >
                                        <FileEdit className="size-3.5 mr-1" /> Edit
                                    </Button>
                                    <Button
                                        size="sm"
                                        onClick={handleRegenerate}
                                        disabled={regenerating}
                                        data-testid="content-detail-regenerate"
                                        className="bg-gradient-to-r from-[hsl(190_95%_55%)] to-[hsl(315_100%_65%)] text-[hsl(240_12%_6%)] hover:opacity-95 font-semibold"
                                    >
                                        <RefreshCw className={`size-3.5 mr-1 ${regenerating ? "animate-spin" : ""}`} />
                                        {regenerating ? "Regenerating…" : "Regenerate"}
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={handleDelete}
                                        data-testid="content-detail-delete"
                                        className="border-border bg-[hsl(240_10%_10%)] text-destructive hover:text-destructive"
                                    >
                                        <Trash2 className="size-3.5" />
                                    </Button>
                                </div>
                            </div>

                            {piece.calendar && (
                                <CalendarBlock calendar={piece.calendar} channel={piece.channel} />
                            )}

                            {piece.meta && (piece.meta.meta_title || piece.meta.meta_description) && (
                                <div
                                    className="rounded-2xl border border-border bg-[hsl(240_12%_9%)] p-4"
                                    data-testid="detail-seo-meta"
                                >
                                    <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground font-semibold mb-2">
                                        SEO Meta
                                    </div>
                                    {piece.meta.meta_title && (
                                        <div className="mb-1.5">
                                            <span className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground mr-2">
                                                Title:
                                            </span>
                                            <span className="text-sm font-medium">{piece.meta.meta_title}</span>
                                        </div>
                                    )}
                                    {piece.meta.meta_description && (
                                        <div>
                                            <span className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground mr-2">
                                                Description:
                                            </span>
                                            <span className="text-sm">{piece.meta.meta_description}</span>
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="rounded-2xl border border-border bg-[hsl(240_12%_8%)] p-5 sm:p-7">
                                <Markdown>{piece.body}</Markdown>
                            </div>
                        </>
                    )}
                </div>
            </main>
            <ContentEditDialog
                open={editOpen}
                onOpenChange={setEditOpen}
                piece={piece}
                onSave={handleSave}
                saving={saving}
            />
        </>
    );
}
