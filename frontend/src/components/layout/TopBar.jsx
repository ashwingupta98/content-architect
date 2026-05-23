import React from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Sidebar } from "./Sidebar";

export function TopBar({ title, subtitle, action }) {
    const navigate = useNavigate();
    return (
        <header
            className="sticky top-0 z-30 border-b border-border bg-[hsl(var(--background)/0.75)] backdrop-blur supports-[backdrop-filter]:bg-[hsl(var(--background)/0.55)]"
            data-testid="app-topbar"
        >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-16">
                <div className="flex items-center gap-3 min-w-0">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="lg:hidden"
                                data-testid="topbar-mobile-menu"
                            >
                                <Menu className="size-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="p-0 w-[280px]">
                            <Sidebar />
                        </SheetContent>
                    </Sheet>
                    <div className="min-w-0">
                        {title && (
                            <div className="font-display text-lg sm:text-xl font-semibold tracking-tight truncate" data-testid="topbar-title">
                                {title}
                            </div>
                        )}
                        {subtitle && (
                            <div className="text-xs sm:text-sm text-muted-foreground truncate" data-testid="topbar-subtitle">
                                {subtitle}
                            </div>
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {action}
                    <Button
                        onClick={() => navigate("/generate/blog")}
                        className="bg-gradient-to-r from-[hsl(190_95%_55%)] to-[hsl(315_100%_65%)] text-[hsl(240_12%_6%)] hover:opacity-95 font-semibold shadow-[0_8px_30px_-10px_hsl(315_100%_65%/0.5)]"
                        data-testid="topbar-new-generation-button"
                    >
                        <Sparkles className="size-4 mr-1.5" /> New Generation
                    </Button>
                </div>
            </div>
        </header>
    );
}
