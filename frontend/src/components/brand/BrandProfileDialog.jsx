import React, { useState, useEffect } from "react";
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
import { Palette } from "lucide-react";

const EMPTY = {
    name: "",
    voice_descriptors: "",
    audience: "",
    do_list: "",
    dont_list: "",
    tone_examples: "",
};

export function BrandProfileDialog({ open, onOpenChange, initialValue, onSave, saving }) {
    const [form, setForm] = useState(EMPTY);

    useEffect(() => {
        if (initialValue) {
            setForm({
                name: initialValue.name || "",
                voice_descriptors: (initialValue.voice_descriptors || []).join(", "),
                audience: initialValue.audience || "",
                do_list: (initialValue.do_list || []).join("; "),
                dont_list: (initialValue.dont_list || []).join("; "),
                tone_examples: initialValue.tone_examples || "",
            });
        } else {
            setForm(EMPTY);
        }
    }, [initialValue, open]);

    const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

    const handleSave = () => {
        const splitList = (s, sep) =>
            s ? s.split(sep).map((x) => x.trim()).filter(Boolean) : [];
        const payload = {
            name: form.name.trim(),
            voice_descriptors: splitList(form.voice_descriptors, ","),
            audience: form.audience.trim() || null,
            do_list: splitList(form.do_list, ";"),
            dont_list: splitList(form.dont_list, ";"),
            tone_examples: form.tone_examples.trim() || null,
        };
        if (!payload.name) return;
        onSave(payload);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[560px] bg-[hsl(240_12%_8%)] border-border">
                <DialogHeader>
                    <DialogTitle className="font-display flex items-center gap-2">
                        <Palette className="size-4 text-[hsl(252_100%_78%)]" />
                        {initialValue ? "Edit Brand Profile" : "Create Brand Profile"}
                    </DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                    <div className="space-y-1.5">
                        <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                            Brand name
                        </Label>
                        <Input
                            placeholder="e.g. BrightFleet Analytics"
                            value={form.name}
                            onChange={(e) => set("name", e.target.value)}
                            data-testid="brand-form-name"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                            Voice descriptors (comma-separated)
                        </Label>
                        <Input
                            placeholder="Professional, authoritative, data-driven"
                            value={form.voice_descriptors}
                            onChange={(e) => set("voice_descriptors", e.target.value)}
                            data-testid="brand-form-voice"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                            Audience
                        </Label>
                        <Input
                            placeholder="e.g. Logistics ops managers at mid-market B2B"
                            value={form.audience}
                            onChange={(e) => set("audience", e.target.value)}
                            data-testid="brand-form-audience"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                            DO (semicolon-separated)
                        </Label>
                        <Textarea
                            rows={2}
                            placeholder="Use specific numbers; Be concrete; Show ROI"
                            value={form.do_list}
                            onChange={(e) => set("do_list", e.target.value)}
                            data-testid="brand-form-do"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                            DON'T (semicolon-separated)
                        </Label>
                        <Textarea
                            rows={2}
                            placeholder="No hype words; Avoid 'revolutionary'"
                            value={form.dont_list}
                            onChange={(e) => set("dont_list", e.target.value)}
                            data-testid="brand-form-dont"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                            Tone examples (optional)
                        </Label>
                        <Textarea
                            rows={2}
                            placeholder="Paste a 1-2 sentence example of ideal voice"
                            value={form.tone_examples}
                            onChange={(e) => set("tone_examples", e.target.value)}
                            data-testid="brand-form-tone-examples"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        data-testid="brand-form-cancel"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSave}
                        disabled={saving || !form.name.trim()}
                        data-testid="brand-form-save"
                        className="bg-gradient-to-r from-[hsl(190_95%_55%)] to-[hsl(315_100%_65%)] text-[hsl(240_12%_6%)] font-semibold hover:opacity-95"
                    >
                        {saving ? "Saving…" : initialValue ? "Save changes" : "Create profile"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
