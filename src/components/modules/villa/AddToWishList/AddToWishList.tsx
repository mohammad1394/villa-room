
"use client";

import { Heart } from "lucide-react";
import { showCustomToast } from "@/components/modules/layout/toast/toast";
import {useFavorites} from "@/services/favorite/useFavorite";
import {useToggleFavorite} from "@/services/favorite/useToggleFavorite";
import {useIsMutating} from "@tanstack/react-query";
import {favoriteKeys} from "@/lib/query-keys";

interface AddToWishListProps {
    villaId: string;
}

function AddToWishList({ villaId }: AddToWishListProps) {
    const {
        data: favorites = [],
        isPending,
    } = useFavorites();

    const {
        mutate,
        isPending: isToggling,
    } = useToggleFavorite();

    const isExist = favorites.some(
        (favorite) => favorite.villaId?._id === villaId
    );

    const isFavoriteMutating = useIsMutating({
        mutationKey: favoriteKeys.toggle(),
    }) > 0;

    const handleToggleFavorite = () => {
        mutate(villaId, {
            onSuccess: (data) => {
                showCustomToast(
                    "موفق",
                    data.message,
                    data.isFavorite ? "check" : "x",
                    "success"
                );
            },
            onError: () => {
                showCustomToast(
                    "خطا",
                    "ارتباط با سرور برقرار نشد",
                    "x",
                    "error"
                );
            },
        });
    };

    return (
        <button
            type="button"
            onClick={handleToggleFavorite}
            disabled={isPending || isFavoriteMutating}
            aria-label={
                isExist
                    ? "حذف از علاقه‌مندی‌ها"
                    : "افزودن به علاقه‌مندی‌ها"
            }
            className="
                absolute left-[15px] top-[10px] z-10
                flex h-9 w-9 items-center justify-center
                rounded-full bg-white/90 transition
                hover:scale-105
                disabled:cursor-not-allowed disabled:opacity-60
            "
        >
            <Heart
                size={20}
                fill={isExist ? "red" : "none"}
                className={isExist ? "text-red-500" : "text-gray-600"}
            />
        </button>
    );
}

export default AddToWishList;
