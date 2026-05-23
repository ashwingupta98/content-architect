import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppShell } from "@/components/layout/AppShell";
import Dashboard from "@/pages/Dashboard";
import Generate from "@/pages/Generate";
import Library from "@/pages/Library";
import LibraryDetail from "@/pages/LibraryDetail";
import BrandProfiles from "@/pages/BrandProfiles";
import PerformanceReview from "@/pages/PerformanceReview";

function App() {
    return (
        <div className="App dark">
            <BrowserRouter>
                <AppShell>
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/generate" element={<Navigate to="/generate/blog" replace />} />
                        <Route path="/generate/:channel" element={<Generate />} />
                        <Route path="/library" element={<Library />} />
                        <Route path="/library/:id" element={<LibraryDetail />} />
                        <Route path="/brand-profiles" element={<BrandProfiles />} />
                        <Route path="/performance-review" element={<PerformanceReview />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </AppShell>
            </BrowserRouter>
        </div>
    );
}

export default App;
