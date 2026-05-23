import React from "react";
import { Button } from "@/components/ui/button";

export function EmptyState({ icon: Icon, title, description, action, testid }) {
    return (
        <div
            className="rounded-2xl border border-dashed border-border bg-[hsl(240_12%_8%)] p-10 sm:p-12 text-center relative overflow-hidden"
            data-testid={testid}
        >
            <div className="absolute -top-24 -right-24 size-56 rounded-full bg-[hsl(190_95%_55%/0.10)] blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 size-56 rounded-full bg-[hsl(315_100%_65%/0.08)] blur-3xl pointer-events-none" />
            <div className="relative">
                {Icon && (
                    <div className="mx-auto size-12 rounded-2xl bg-[hsl(240_10%_12%)] border border-border flex items-center justify-center mb-4">
                        <Icon className="size-5 text-[hsl(190_95%_70%)]" />
                    </div>
                )}
                <div className="font-display text-xl sm:text-2xl font-semibold tracking-tight mb-2">
                    {title}
                </div>
                {description && (
                    <div className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed mb-5">
                        {description}
                    </div>
                )}
                {action}
            </div>
        </div>
    );
}
