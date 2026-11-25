
"use client";

import { useState } from "react";

import VillaView from "@/components/modules/villa/villaviews/VillaView";
import VillaFilter from "@/components/modules/villa/VillaFilter/VillaFilter";

import { useVillas } from "@/hooks/villa/useVillas";
import type { VillaFilters } from "@/lib/query-keys";

function VillaContent() {
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [filters, setFilters] = useState<VillaFilters>({});

    const {
        data: villas = [],
        isPending,
        isError,
    } = useVillas(filters);

    if (isPending) {
        return <p>در حال دریافت اطلاعات ویلاها...</p>;
    }

    if (isError) {
        return <p>دریافت اطلاعات ویلاها با خطا مواجه شد.</p>;
    }

    return (
        <>
            <VillaFilter
                villasCount={villas.length}
                viewMode={viewMode}
                setViewMode={setViewMode}
                onFilterChange={setFilters}
            />

            <VillaView
                villas={villas}
                viewMode={viewMode}
            />
        </>
    );
}

export default VillaContent;
