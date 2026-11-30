
"use client";

import Link from "next/link";

import VillaView from "@/components/modules/villa/villaviews/VillaView";
import VillaSkeleton from "@/components/modules/villa/VillaContent/VillaSkeleton";
import VillaErrorState from "@/components/modules/villa/VillaContent/VillaErrorState";
import {useFavorites} from "@/services/favorite/useFavorite";

function WishlistContent() {
    const {
        data: favorites = [],
        isPending,
        isError,
        refetch,
    } = useFavorites();

    if (isPending) {
        return <VillaSkeleton />;
    }

    if (isError) {
        return <VillaErrorState onRetry={() => refetch()} />;
    }

    const villas = favorites.flatMap((favorite) => {
        const villa = favorite.villaId;

        if (!villa || !("title" in villa)) {
            return [];
        }

        return [villa];
    });

    if (villas.length === 0) {
        return (
            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    هنوز ویلایی به علاقه‌مندی‌ها اضافه نکردی!
                </h3>

                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    ویلاهای مورد علاقه‌ات رو پیدا کن و به این لیست اضافه کن.
                </p>

                <Link
                    href="/villas"
                    className="mt-5 rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-medium text-white transition hover:bg-[var(--primary-hover)]"
                >
                    مشاهده ویلاها
                </Link>
            </div>
        );
    }

    return (
        <VillaView
            villas={villas}
            viewMode="grid"
        />
    );
}

export default WishlistContent;
