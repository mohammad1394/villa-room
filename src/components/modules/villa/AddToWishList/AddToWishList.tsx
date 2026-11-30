
"use client";

import { Heart } from "lucide-react";
import { showCustomToast } from "@/components/modules/layout/toast/toast";
import {useFavorites} from "@/services/favorite/useFavorite";
import {useToggleFavorite} from "@/services/favorite/useToggleFavorite";
import {useIsMutating} from "@tanstack/react-query";
import {favoriteKeys} from "@/lib/query-keys";
import axios from "axios";
import type { AxiosError } from "axios";
import {useCurrentUser} from "@/services/auth/useCurrentUser";
import {useRouter} from "next/navigation";

interface AddToWishListProps {
    villaId: string;
}

const getFavoriteErrorMessage = (error: unknown): string => {
    if (axios.isAxiosError(error)) {
        const status = (error as AxiosError).response?.status;

        switch (status) {
            case 401:
                return "برای استفاده از علاقه‌مندی‌ها ابتدا وارد حساب کاربری شوید.";

            case 403:
                return "شما اجازه انجام این عملیات را ندارید.";

            case 404:
                return "ویلا موردنظر پیدا نشد.";

            case 500:
                return "خطای داخلی سرور رخ داده است.";

            default:
                return "در دریافت اطلاعات از سرور مشکلی رخ داده است.";
        }
    }

    return "ارتباط با سرور برقرار نشد.";
};

function AddToWishList({ villaId }: AddToWishListProps) {

    const router = useRouter();

    const {
        data: user,
        isPending: isUserPending,
    } = useCurrentUser();

    const {
        data: favorites = [],
        isLoading: isFavoritesLoading,
    } = useFavorites();

    const {mutate} = useToggleFavorite();

    const isExist = favorites.some(
        (favorite) => favorite.villaId?._id === villaId
    );

    const isFavoriteMutating = useIsMutating({
        mutationKey: favoriteKeys.toggle(),
    }) > 0;

    const handleToggleFavorite = () => {
        if (isUserPending) return;

        if (!user) {
            router.push("/login");
            return;
        }

        mutate(villaId, {
            onSuccess: (data) => {
                showCustomToast(
                    "موفق",
                    data.message,
                    data.isFavorite ? "check" : "x",
                    "success"
                );
            },
            onError: (error) => {
                showCustomToast(
                    "خطا",
                    getFavoriteErrorMessage(error),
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
            disabled={
                isUserPending ||
                isFavoritesLoading ||
                isFavoriteMutating
            }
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
