import React from "react";
import { Sidebar } from "./Sidebar";
import { Toaster } from "@/components/ui/sonner";

export function AppShell({ children }) {
    return (
        <div className="flex min-h-screen bg-background text-foreground antialiased">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0">{children}</div>
            <Toaster
                position="top-right"
                richColors
                toastOptions={{
                    style: {
                        background: "hsl(240 10% 10%)",
                        border: "1px solid hsl(240 10% 18%)",
                        color: "hsl(0 0% 98%)",
                    },
                }}
            />
        </div>
    );
}
