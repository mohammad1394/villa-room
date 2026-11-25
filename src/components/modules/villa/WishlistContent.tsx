
"use client";

import { useState } from "react";
import VillaView from "@/components/modules/villa/villaviews/VillaView";
import type { VillaType } from "@/types/Villa";

type WishlistContentProps = {
    villas: VillaType[];
};

function WishlistContent({ villas }: WishlistContentProps) {
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

    return (
        <VillaView
            villas={villas}
            viewMode={viewMode}
        />
    );
}

export default WishlistContent;
