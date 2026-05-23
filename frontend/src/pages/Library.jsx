import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { TopBar } from "@/components/layout/TopBar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Search, Library as LibraryIcon, Sparkles } from "lucide-react";
import { CHANNEL_ORDER, getChannel } from "@/lib/channels";
import { listContent, listBrandProfiles } from "@/lib/api";
import { ContentCard } from "@/components/library/ContentCard";
import { EmptyState } from "@/components/common/EmptyState";

export default function Library() {
    const navigate = useNavigate();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [channel, setChannel] = useState("all");
    const [status, setStatus] = useState("all");
    const [brand, setBrand] = useState("all");
    const [brands, setBrands] = useState([]);

    const fetchData = async () => {
        setLoading(true);
        const params = {};
        if (channel !== "all") params.channel = channel;
        if (status !== "all") params.status = status;
        if (brand !== "all") params.brand_profile_id = brand;
        if (search.trim()) params.search = search.trim();
        try {
            const data = await listContent(params);
            setItems(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        listBrandProfiles().then(setBrands).catch(() => {});
    }, []);

    useEffect(() => {
        const t = setTimeout(fetchData, 250);
        return () => clearTimeout(t);
        // eslint-disable-next-line
    }, [search, channel, status, brand]);

    const resetFilters = () => {
        setSearch("");
        setChannel("all");
        setStatus("all");
        setBrand("all");
    };

    const hasFilters =
        search.trim() || channel !== "all" || status !== "all" || brand !== "all";

    return (
        <>
            <TopBar title="Content Library" subtitle="All generated content, searchable and filterable" />
            <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8" data-testid="library-page">
                <div className="max-w-[1280px] mx-auto space-y-5">
                    <div className="rounded-2xl border border-border bg-[hsl(240_12%_8%)] p-4">
                        <div className="flex flex-col lg:flex-row gap-3">
                            <div className="relative flex-1 min-w-0">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search by title or keywords…"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="pl-9 bg-[hsl(240_10%_10%)] border-border"
                                    data-testid="library-search-input"
                                />
                            </div>
                            <div className="grid grid-cols-3 gap-3 lg:flex lg:items-center">
                                <Select value={channel} onValueChange={setChannel}>
                                    <SelectTrigger
                                        className="bg-[hsl(240_10%_10%)] border-border lg:w-[160px]"
                                        data-testid="library-channel-filter-select"
                                    >
                                        <SelectValue placeholder="Channel" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All channels</SelectItem>
                                        {CHANNEL_ORDER.map((c) => (
                                            <SelectItem key={c} value={c}>
                                                {getChannel(c).name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <Select value={status} onValueChange={setStatus}>
                                    <SelectTrigger
                                        className="bg-[hsl(240_10%_10%)] border-border lg:w-[150px]"
                                        data-testid="library-status-filter-select"
                                    >
                                        <SelectValue placeholder="Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All statuses</SelectItem>
                                        {["draft", "ready", "scheduled", "published"].map((s) => (
                                            <SelectItem key={s} value={s}>
                                                {s[0].toUpperCase() + s.slice(1)}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <Select value={brand} onValueChange={setBrand}>
                                    <SelectTrigger
                                        className="bg-[hsl(240_10%_10%)] border-border lg:w-[170px]"
                                        data-testid="library-brand-filter-select"
                                    >
                                        <SelectValue placeholder="Brand" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All brands</SelectItem>
                                        {brands.map((b) => (
                                            <SelectItem key={b.id} value={b.id}>
                                                {b.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            {hasFilters && (
                                <Button
                                    variant="outline"
                                    onClick={resetFilters}
                                    className="border-border bg-[hsl(240_10%_10%)]"
                                    data-testid="library-reset-filters"
                                >
                                    Reset
                                </Button>
                            )}
                        </div>
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div
                                    key={i}
                                    className="rounded-2xl border border-border bg-[hsl(240_12%_8%)] p-5 h-40 shimmer"
                                />
                            ))}
                        </div>
                    ) : items.length === 0 ? (
                        <EmptyState
                            icon={LibraryIcon}
                            title={hasFilters ? "No results match those filters" : "Your library is empty"}
                            description={
                                hasFilters
                                    ? "Try clearing filters or searching for a different keyword."
                                    : "Generate your first piece of content to see it here."
                            }
                            action={
                                hasFilters ? (
                                    <Button
                                        onClick={resetFilters}
                                        className="bg-gradient-to-r from-[hsl(190_95%_55%)] to-[hsl(315_100%_65%)] text-[hsl(240_12%_6%)] font-semibold hover:opacity-95"
                                        data-testid="library-empty-reset"
                                    >
                                        Clear filters
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={() => navigate("/generate/blog")}
                                        className="bg-gradient-to-r from-[hsl(190_95%_55%)] to-[hsl(315_100%_65%)] text-[hsl(240_12%_6%)] font-semibold hover:opacity-95"
                                        data-testid="library-empty-generate"
                                    >
                                        <Sparkles className="size-4 mr-1.5" /> Start generating
                                    </Button>
                                )
                            }
                            testid="library-empty-state"
                        />
                    ) : (
                        <div
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                            data-testid="library-grid"
                        >
                            {items.map((p) => (
                                <ContentCard key={p.id} piece={p} />
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </>
    );
}
