import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const STAGES = [
    "Drafting outline…",
    "Writing variants…",
    "Polishing brand voice…",
    "Formatting for channel…",
    "Appending content calendar…",
];

export function GenerationLoader({ visible }) {
    const [stage, setStage] = useState(0);
    const [pct, setPct] = useState(8);

    useEffect(() => {
        if (!visible) {
            setStage(0);
            setPct(8);
            return;
        }
        const t = setInterval(() => {
            setPct((p) => Math.min(p + Math.random() * 6 + 2, 92));
            setStage((s) => Math.min(s + (Math.random() > 0.55 ? 1 : 0), STAGES.length - 1));
        }, 1100);
        return () => clearInterval(t);
    }, [visible]);

    if (!visible) return null;
    return (
        <div
            className="rounded-2xl border border-border bg-[hsl(240_12%_9%)] p-5 shadow-[var(--shadow-elev-1)] relative overflow-hidden"
            data-testid="generation-progress"
        >
            <div className="absolute -top-24 -right-24 size-64 rounded-full bg-[hsl(190_95%_55%/0.15)] blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 size-64 rounded-full bg-[hsl(315_100%_65%/0.12)] blur-3xl pointer-events-none" />
            <div className="relative">
                <div className="flex items-center gap-2 mb-3">
                    <Loader2 className="size-4 animate-spin text-[hsl(190_95%_70%)]" />
                    <div className="font-display font-semibold text-sm tracking-tight">
                        Generating…
                    </div>
                </div>
                <div
                    className="text-[15px] font-medium text-foreground mb-3 transition-opacity duration-300"
                    data-testid="generation-progress-message"
                >
                    {STAGES[stage]}
                </div>
                <Progress value={pct} className="h-1.5 bg-[hsl(240_10%_14%)]" />
                <div className="mt-4 grid grid-cols-1 gap-2">
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="h-3 rounded-md shimmer"
                            style={{ width: `${100 - i * 12}%` }}
                        />
                    ))}
                </div>
                <div className="mt-3 text-xs text-muted-foreground">
                    This typically takes 15–50 seconds. Claude Sonnet 4.5 is crafting your content.
                </div>
            </div>
        </div>
    );
}
