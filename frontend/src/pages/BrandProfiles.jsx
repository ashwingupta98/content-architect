import React, { useEffect, useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Button } from "@/components/ui/button";
import { Plus, Palette, Edit3, Trash2, Users } from "lucide-react";
import {
    listBrandProfiles,
    createBrandProfile,
    updateBrandProfile,
    deleteBrandProfile,
} from "@/lib/api";
import { BrandProfileDialog } from "@/components/brand/BrandProfileDialog";
import { EmptyState } from "@/components/common/EmptyState";
import { toast } from "sonner";
import { formatRelative } from "@/lib/format";

export default function BrandProfiles() {
    const [profiles, setProfiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [saving, setSaving] = useState(false);

    const fetchProfiles = async () => {
        setLoading(true);
        try {
            setProfiles(await listBrandProfiles());
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfiles();
    }, []);

    const handleSave = async (payload) => {
        setSaving(true);
        try {
            if (editing) {
                await updateBrandProfile(editing.id, payload);
                toast.success("Brand profile updated");
            } else {
                await createBrandProfile(payload);
                toast.success("Brand profile created");
            }
            setOpen(false);
            setEditing(null);
            fetchProfiles();
        } catch (e) {
            toast.error("Save failed");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this brand profile?")) return;
        try {
            await deleteBrandProfile(id);
            toast.success("Deleted");
            fetchProfiles();
        } catch {
            toast.error("Delete failed");
        }
    };

    return (
        <>
            <TopBar
                title="Brand Profiles"
                subtitle="Reusable voices applied to any generation"
                action={
                    <Button
                        onClick={() => {
                            setEditing(null);
                            setOpen(true);
                        }}
                        className="bg-gradient-to-r from-[hsl(252_100%_68%)] to-[hsl(315_100%_65%)] text-[hsl(240_12%_6%)] hover:opacity-95 font-semibold"
                        data-testid="brand-create-button"
                    >
                        <Plus className="size-4 mr-1" /> New profile
                    </Button>
                }
            />
            <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8" data-testid="brand-profiles-page">
                <div className="max-w-[1280px] mx-auto">
                    {loading ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[1, 2, 3].map((i) => (
                                <div
                                    key={i}
                                    className="rounded-2xl border border-border bg-[hsl(240_12%_8%)] p-5 h-48 shimmer"
                                />
                            ))}
                        </div>
                    ) : profiles.length === 0 ? (
                        <EmptyState
                            icon={Palette}
                            title="No brand profiles yet"
                            description="Create reusable brand voices to ensure every generation matches your client's tone, audience, and do/don'ts."
                            action={
                                <Button
                                    onClick={() => {
                                        setEditing(null);
                                        setOpen(true);
                                    }}
                                    className="bg-gradient-to-r from-[hsl(252_100%_68%)] to-[hsl(315_100%_65%)] text-[hsl(240_12%_6%)] font-semibold hover:opacity-95"
                                    data-testid="brand-empty-create"
                                >
                                    <Plus className="size-4 mr-1" /> Create your first profile
                                </Button>
                            }
                            testid="brand-empty-state"
                        />
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {profiles.map((p) => (
                                <div
                                    key={p.id}
                                    className="relative rounded-2xl border border-border bg-[hsl(240_12%_8%)] p-5 hover:shadow-[var(--shadow-elev-2)] transition-shadow"
                                    data-testid={`brand-card-${p.id}`}
                                >
                                    <div
                                        className="absolute left-0 top-5 bottom-5 w-[3px] rounded-full bg-[hsl(252_100%_68%)]"
                                    />
                                    <div className="flex items-start justify-between gap-2 mb-3">
                                        <div className="flex items-center gap-2">
                                            <div className="size-8 rounded-lg bg-[hsl(252_100%_68%/0.14)] border border-[hsl(252_100%_68%/0.3)] flex items-center justify-center">
                                                <Users className="size-4 text-[hsl(252_100%_78%)]" />
                                            </div>
                                            <div className="font-display text-base font-semibold tracking-tight truncate" data-testid={`brand-card-name-${p.id}`}>
                                                {p.name}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Button
                                                size="icon"
                                                variant="ghost"
                                                onClick={() => {
                                                    setEditing(p);
                                                    setOpen(true);
                                                }}
                                                className="size-8"
                                                data-testid={`brand-edit-${p.id}`}
                                            >
                                                <Edit3 className="size-3.5" />
                                            </Button>
                                            <Button
                                                size="icon"
                                                variant="ghost"
                                                onClick={() => handleDelete(p.id)}
                                                className="size-8 text-destructive hover:text-destructive"
                                                data-testid={`brand-delete-${p.id}`}
                                            >
                                                <Trash2 className="size-3.5" />
                                            </Button>
                                        </div>
                                    </div>
                                    {p.voice_descriptors && p.voice_descriptors.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 mb-3">
                                            {p.voice_descriptors.slice(0, 5).map((v, i) => (
                                                <span
                                                    key={i}
                                                    className="text-[10px] uppercase tracking-[0.12em] font-semibold px-2 py-0.5 rounded-md bg-[hsl(252_100%_68%/0.12)] text-[hsl(252_100%_78%)] border border-[hsl(252_100%_68%/0.25)]"
                                                >
                                                    {v}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                    {p.audience && (
                                        <div className="text-xs text-muted-foreground mb-2">
                                            <span className="uppercase tracking-[0.12em] font-semibold mr-1">
                                                Audience:
                                            </span>
                                            {p.audience}
                                        </div>
                                    )}
                                    {p.do_list && p.do_list.length > 0 && (
                                        <div className="text-xs text-muted-foreground line-clamp-2">
                                            <span className="uppercase tracking-[0.12em] font-semibold text-[hsl(88_100%_78%)] mr-1">
                                                Do:
                                            </span>
                                            {p.do_list.join("; ")}
                                        </div>
                                    )}
                                    {p.dont_list && p.dont_list.length > 0 && (
                                        <div className="text-xs text-muted-foreground line-clamp-2 mt-1">
                                            <span className="uppercase tracking-[0.12em] font-semibold text-[hsl(0_72%_70%)] mr-1">
                                                Don't:
                                            </span>
                                            {p.dont_list.join("; ")}
                                        </div>
                                    )}
                                    <div className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground mt-4">
                                        Updated {formatRelative(p.updated_at)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
            <BrandProfileDialog
                open={open}
                onOpenChange={(v) => {
                    setOpen(v);
                    if (!v) setEditing(null);
                }}
                initialValue={editing}
                onSave={handleSave}
                saving={saving}
            />
        </>
    );
}
