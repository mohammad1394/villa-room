
"use client";

import { useState } from "react";

import VillaView from "@/components/modules/villa/villaviews/VillaView";
import VillaFilter from "@/components/modules/villa/VillaFilter/VillaFilter";

import { useVillas } from "@/hooks/villa/useVillas";
import type { VillaFilters } from "@/lib/query-keys";
import VillaSkeleton from "@/components/modules/villa/VillaContent/VillaSkeleton";
import VillaEmptyState from "@/components/modules/villa/VillaContent/VillaEmptyState";
import VillaErrorState from "@/components/modules/villa/VillaContent/VillaErrorState";

function VillaContent() {
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [filters, setFilters] = useState<VillaFilters>({});

    const {
        data: villas = [],
        isPending,
        isError,
        isFetching,
        refetch
    } = useVillas(filters);

    if (isPending) {
        return <VillaSkeleton/>;
    }

    if (isError) {
        return <VillaErrorState onRetry={() => {refetch()}}/>;
    }

    return (
        <>
            <VillaFilter
                villasCount={villas.length}
                viewMode={viewMode}
                setViewMode={setViewMode}
                onFilterChange={setFilters}
            />
            <div className="relative">
                {isFetching && !isPending && (
                    <div className="absolute left-65 top-[-55px] flex items-center gap-2 text-xs text-gray-500">
                        <span className="h-3 w-3 animate-spin rounded-full border-2 border-gray-300 border-t-[var(--primary)]" />
                        در حال به‌روزرسانی...
                    </div>
                )}

                {villas.length === 0 ? (
                    <VillaEmptyState
                        onReset={() => setFilters({})}
                    />
                ) : (
                    <VillaView
                        villas={villas}
                        viewMode={viewMode}
                    />
                )}
            </div>
        </>
    );
}

export default VillaContent;
