import React, { useEffect, useState } from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { listBrandProfiles } from "@/lib/api";
import { Palette } from "lucide-react";

export function BrandSelector({
    value,
    onChange,
    overrides,
    onOverridesChange,
    overrideEnabled,
    onOverrideEnabledChange,
}) {
    const [profiles, setProfiles] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        let mounted = true;
        setLoading(true);
        listBrandProfiles()
            .then((p) => mounted && setProfiles(p))
            .catch(() => {})
            .finally(() => mounted && setLoading(false));
        return () => {
            mounted = false;
        };
    }, []);

    return (
        <div className="rounded-2xl border border-border bg-[hsl(240_12%_8%)] p-4 space-y-4">
            <div className="flex items-center gap-2">
                <Palette className="size-4 text-[hsl(252_100%_78%)]" />
                <div className="font-display font-semibold text-sm tracking-tight">
                    Brand Voice
                </div>
            </div>
            <div className="space-y-2">
                <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                    Brand Profile
                </Label>
                <Select
                    value={value || "none"}
                    onValueChange={(v) => onChange(v === "none" ? null : v)}
                >
                    <SelectTrigger
                        className="bg-[hsl(240_10%_10%)] border-border"
                        data-testid="brand-profile-select"
                    >
                        <SelectValue placeholder={loading ? "Loading…" : "No brand profile"} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="none" data-testid="brand-profile-option-none">
                            No brand profile (balanced tone)
                        </SelectItem>
                        {profiles.map((p) => (
                            <SelectItem
                                key={p.id}
                                value={p.id}
                                data-testid={`brand-profile-option-${p.id}`}
                            >
                                {p.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-[hsl(240_10%_10%)] px-3 py-2">
                <div className="min-w-0">
                    <div className="text-sm font-medium">Per‑generation overrides</div>
                    <div className="text-[11px] text-muted-foreground">
                        Tweak voice / audience for just this run.
                    </div>
                </div>
                <Switch
                    checked={overrideEnabled}
                    onCheckedChange={onOverrideEnabledChange}
                    data-testid="brand-overrides-toggle"
                />
            </div>
            {overrideEnabled && (
                <div className="space-y-3 pt-1">
                    <div className="space-y-1.5">
                        <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                            Voice descriptors (override)
                        </Label>
                        <Input
                            placeholder="e.g. Bold, witty, confident"
                            value={overrides.voice_descriptors || ""}
                            onChange={(e) =>
                                onOverridesChange({
                                    ...overrides,
                                    voice_descriptors: e.target.value,
                                })
                            }
                            data-testid="brand-override-voice"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                            Audience (override)
                        </Label>
                        <Input
                            placeholder="e.g. Mid-market B2B logistics ops managers"
                            value={overrides.audience || ""}
                            onChange={(e) =>
                                onOverridesChange({
                                    ...overrides,
                                    audience: e.target.value,
                                })
                            }
                            data-testid="brand-override-audience"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                            DO (override, semicolon-separated)
                        </Label>
                        <Textarea
                            placeholder="Use numbers; Be specific; Show ROI"
                            rows={2}
                            value={overrides.do_list || ""}
                            onChange={(e) =>
                                onOverridesChange({ ...overrides, do_list: e.target.value })
                            }
                            data-testid="brand-override-do"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                            DON'T (override, semicolon-separated)
                        </Label>
                        <Textarea
                            placeholder="No hype words; Avoid clichés"
                            rows={2}
                            value={overrides.dont_list || ""}
                            onChange={(e) =>
                                onOverridesChange({
                                    ...overrides,
                                    dont_list: e.target.value,
                                })
                            }
                            data-testid="brand-override-dont"
                        />
                    </div>
                </div>
            )}
        </div>
    );
}

export function buildOverridesPayload(overrides) {
    if (!overrides) return null;
    const splitList = (s) =>
        s ? s.split(";").map((x) => x.trim()).filter(Boolean) : null;
    const splitVoice = (s) =>
        s ? s.split(",").map((x) => x.trim()).filter(Boolean) : null;
    const payload = {
        voice_descriptors: splitVoice(overrides.voice_descriptors),
        audience: overrides.audience || null,
        do_list: splitList(overrides.do_list),
        dont_list: splitList(overrides.dont_list),
    };
    const cleaned = Object.fromEntries(
        Object.entries(payload).filter(([, v]) => v && (Array.isArray(v) ? v.length > 0 : true))
    );
    return Object.keys(cleaned).length ? cleaned : null;
}
