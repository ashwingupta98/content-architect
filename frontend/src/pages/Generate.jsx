import React, { useState, useMemo, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { TopBar } from "@/components/layout/TopBar";
import { Button } from "@/components/ui/button";
import { getChannel, CHANNELS } from "@/lib/channels";
import {
    FORM_BY_CHANNEL,
    DEFAULTS_BY_CHANNEL,
} from "@/components/generators/Forms";
import { BrandSelector, buildOverridesPayload } from "@/components/common/BrandSelector";
import { GenerationResult } from "@/components/generators/GenerationResult";
import { GenerationLoader } from "@/components/common/GenerationLoader";
import { generateByChannel } from "@/lib/api";
import { Sparkles, Wand2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export default function Generate() {
    const { channel } = useParams();
    const navigate = useNavigate();
    const ch = useMemo(() => getChannel(channel), [channel]);
    const Form = FORM_BY_CHANNEL[channel];

    const [values, setValues] = useState(DEFAULTS_BY_CHANNEL[channel] || {});
    const [brandProfileId, setBrandProfileId] = useState(null);
    const [overrideEnabled, setOverrideEnabled] = useState(false);
    const [overrides, setOverrides] = useState({
        voice_descriptors: "",
        audience: "",
        do_list: "",
        dont_list: "",
    });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    useEffect(() => {
        setValues(DEFAULTS_BY_CHANNEL[channel] || {});
        setResult(null);
    }, [channel]);

    if (!Form || !CHANNELS[channel]) {
        return (
            <>
                <TopBar title="Workflow not found" />
                <main className="p-8">
                    <Button onClick={() => navigate("/")} data-testid="unknown-channel-back">
                        Back to dashboard
                    </Button>
                </main>
            </>
        );
    }

    const handleGenerate = async () => {
        setLoading(true);
        setResult(null);
        try {
            const payload = {
                ...values,
                brand_profile_id: brandProfileId || null,
                brand_overrides: overrideEnabled ? buildOverridesPayload(overrides) : null,
                save: true,
            };
            const res = await generateByChannel[channel](payload);
            setResult(res);
            toast.success("Content generated & saved to library");
        } catch (e) {
            const detail = e?.response?.data?.detail || e?.message || "Generation failed";
            toast.error(detail);
        } finally {
            setLoading(false);
        }
    };

    const handleRegenerate = () => handleGenerate();
    const handleViewInLibrary = () => {
        if (result?.saved_id) navigate(`/library/${result.saved_id}`);
    };

    const Icon = ch.Icon;

    return (
        <>
            <TopBar
                title={ch.fullName}
                subtitle={ch.description}
                action={
                    <Button
                        variant="outline"
                        onClick={() => navigate("/")}
                        className="border-border bg-[hsl(240_10%_10%)] hidden sm:inline-flex"
                        data-testid="generate-back-button"
                    >
                        <ArrowLeft className="size-3.5 mr-1" /> Dashboard
                    </Button>
                }
            />
            <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8" data-testid={`generate-${channel}-page`}>
                <div className="max-w-[1280px] mx-auto">
                    <div className="flex items-center gap-3 mb-6">
                        <div className={`size-10 rounded-xl flex items-center justify-center ${ch.bgClass} border ${ch.borderClass}`}>
                            <Icon className={`size-5 ${ch.textClass}`} />
                        </div>
                        <div>
                            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-semibold">
                                Workflow
                            </div>
                            <div className="font-display text-xl font-semibold tracking-tight">{ch.fullName}</div>
                        </div>
                    </div>
                    <div className="grid lg:grid-cols-[minmax(0,420px),1fr] gap-6">
                        <aside className="space-y-4">
                            <BrandSelector
                                value={brandProfileId}
                                onChange={setBrandProfileId}
                                overrides={overrides}
                                onOverridesChange={setOverrides}
                                overrideEnabled={overrideEnabled}
                                onOverrideEnabledChange={setOverrideEnabled}
                            />
                            <div className="rounded-2xl border border-border bg-[hsl(240_12%_8%)] p-4">
                                <div className="flex items-center gap-2 mb-3">
                                    <Wand2 className={`size-4 ${ch.textClass}`} />
                                    <div className="font-display font-semibold text-sm tracking-tight">
                                        Workflow inputs
                                    </div>
                                </div>
                                <Form values={values} onChange={setValues} />
                            </div>
                            <Button
                                onClick={handleGenerate}
                                disabled={loading}
                                className="w-full bg-gradient-to-r from-[hsl(190_95%_55%)] to-[hsl(315_100%_65%)] text-[hsl(240_12%_6%)] hover:opacity-95 font-semibold shadow-[0_10px_40px_-12px_hsl(315_100%_65%/0.55)] h-12"
                                data-testid="generator-submit-button"
                            >
                                <Sparkles className="size-4 mr-1.5" />
                                {loading ? "Generating…" : "Generate content"}
                            </Button>
                            {result?.saved_id && (
                                <Button
                                    variant="outline"
                                    onClick={handleViewInLibrary}
                                    className="w-full border-border bg-[hsl(240_10%_10%)]"
                                    data-testid="generator-view-in-library"
                                >
                                    Open in library
                                </Button>
                            )}
                        </aside>
                        <section className="min-w-0">
                            {loading && <GenerationLoader visible={true} />}
                            {!loading && !result && (
                                <div
                                    className="rounded-2xl border border-dashed border-border bg-[hsl(240_12%_8%)] p-10 sm:p-12 text-center relative overflow-hidden"
                                    data-testid="generator-empty"
                                >
                                    <div
                                        className="absolute -top-24 -right-24 size-64 rounded-full blur-3xl opacity-25 pointer-events-none"
                                        style={{ backgroundColor: ch.accentHex }}
                                    />
                                    <div className="relative">
                                        <div
                                            className={`mx-auto size-12 rounded-2xl flex items-center justify-center ${ch.bgClass} border ${ch.borderClass} mb-4`}
                                        >
                                            <Icon className={`size-5 ${ch.textClass}`} />
                                        </div>
                                        <div className="font-display text-xl sm:text-2xl font-semibold tracking-tight mb-1.5">
                                            Ready to generate
                                        </div>
                                        <div className="text-sm text-muted-foreground max-w-md mx-auto">
                                            Fill in the workflow inputs, optionally pick a brand profile, and hit{" "}
                                            <span className="text-foreground font-medium">Generate content</span>.
                                            Output appears here with a copy‑ready Content Calendar block.
                                        </div>
                                    </div>
                                </div>
                            )}
                            {!loading && result && (
                                <GenerationResult
                                    result={result}
                                    channel={channel}
                                    onRegenerate={handleRegenerate}
                                    regenerating={loading}
                                />
                            )}
                        </section>
                    </div>
                </div>
            </main>
        </>
    );
}
