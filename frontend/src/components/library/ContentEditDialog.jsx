import React, { useEffect, useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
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
import { FileEdit } from "lucide-react";

export function ContentEditDialog({ open, onOpenChange, piece, onSave, saving }) {
    const [form, setForm] = useState({
        title: "",
        body: "",
        status: "draft",
        publish_date: "",
    });

    useEffect(() => {
        if (piece) {
            setForm({
                title: piece.title || "",
                body: piece.body || "",
                status: piece.status || "draft",
                publish_date:
                    piece.publish_date ||
                    (piece.calendar && piece.calendar.recommended_publish_date) ||
                    "",
            });
        }
    }, [piece, open]);

    if (!piece) return null;
    const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[860px] max-h-[90vh] overflow-y-auto bg-[hsl(240_12%_8%)] border-border">
                <DialogHeader>
                    <DialogTitle className="font-display flex items-center gap-2">
                        <FileEdit className="size-4 text-[hsl(190_95%_70%)]" />
                        Edit content
                    </DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                    <div className="space-y-1.5">
                        <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                            Title
                        </Label>
                        <Input
                            value={form.title}
                            onChange={(e) => set("title", e.target.value)}
                            data-testid="edit-title"
                        />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                                Status
                            </Label>
                            <Select
                                value={form.status}
                                onValueChange={(v) => set("status", v)}
                            >
                                <SelectTrigger
                                    className="bg-[hsl(240_10%_10%)] border-border"
                                    data-testid="edit-status"
                                >
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {["draft", "ready", "scheduled", "published"].map((s) => (
                                        <SelectItem key={s} value={s}>
                                            {s[0].toUpperCase() + s.slice(1)}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-1.5">
                            <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                                Publish date
                            </Label>
                            <Input
                                type="date"
                                value={form.publish_date || ""}
                                onChange={(e) => set("publish_date", e.target.value)}
                                data-testid="edit-publish-date"
                            />
                        </div>
                    </div>
                    <div className="space-y-1.5">
                        <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                            Body (markdown)
                        </Label>
                        <Textarea
                            rows={18}
                            className="font-mono text-[13px] leading-relaxed"
                            value={form.body}
                            onChange={(e) => set("body", e.target.value)}
                            data-testid="edit-body"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        data-testid="edit-cancel"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={() => onSave(form)}
                        disabled={saving}
                        data-testid="edit-save"
                        className="bg-gradient-to-r from-[hsl(190_95%_55%)] to-[hsl(315_100%_65%)] text-[hsl(240_12%_6%)] font-semibold hover:opacity-95"
                    >
                        {saving ? "Saving…" : "Save changes"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
