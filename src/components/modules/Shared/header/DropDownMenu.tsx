
"use client";

import { useState } from "react";
import {
    Heart,
    LayoutDashboard,
    LogOut,
    ReceiptText,
    Train,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import {authKeys, favoriteKeys} from "@/lib/query-keys";
import { showCustomToast } from "@/components/modules/layout/toast/toast";

type User = {
    _id: string;
    fullName: string;
    role: "Admin" | "User" | "SuperAdmin";
};

interface NavbarActionsProps {
    user: User | null;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

function DropDownMenu({ isOpen, setIsOpen, user }: NavbarActionsProps) {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const queryClient = useQueryClient();

    const handleNavigate = (path: string) => {
        setIsOpen(!isOpen);
        router.push(path);
    };

    const handleLogout = async () => {
        if (isLoading) return;

        setIsLoading(true);

        try {
            const response = await fetch("/api/auth/logout", {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error("Logout failed");
            }

            queryClient.setQueryData(
                authKeys.currentUser(),
                null
            );

            queryClient.removeQueries({
                queryKey: favoriteKeys.all,
            });

            showCustomToast(
                "موفق",
                "شما با موفقیت خارج شدید",
                "check",
                "success"
            );

            setIsOpen(false);
            router.push("/");
            router.refresh();
        } catch (error) {
            console.error(error);

            showCustomToast(
                "خطا",
                "خطایی هنگام خروج از حساب رخ داد",
                "x",
                "error"
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div
            className={`
                absolute right-0 top-[calc(100%+8px)] z-50
                w-[200px] overflow-hidden rounded-xl
                border border-gray-100 bg-white text-gray-700 shadow-xl
                transform transition-all duration-200 ease-out
                ${
                isOpen
                    ? "visible translate-y-0 scale-100 opacity-100"
                    : "invisible -translate-y-2 scale-95 opacity-0"
            }
            `}
        >
            <div className="border-b border-gray-100 px-4 py-3">
                <p className="text-[12px] text-gray-400">خوش آمدید</p>
                <p className="truncate text-[13px] font-medium text-gray-800">
                    {user?.fullName || "کاربر"}
                </p>
            </div>

            {user?.role !== "User" ? (
                <button
                    onClick={() => handleNavigate("/admin-panel")}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-right text-[13px] transition-colors hover:bg-gray-50"
                >
                    <LayoutDashboard size={18} className="text-gray-400" />
                    پنل مدیریت
                </button>
            ) : (
                <button
                    onClick={() => handleNavigate("/panel")}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-right text-[13px] transition-colors hover:bg-gray-50"
                >
                    <LayoutDashboard size={18} className="text-gray-400" />
                    پنل کاربری
                </button>
            )}

            <button
                onClick={() => handleNavigate("/panel/my-bookings")}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-right text-[13px] transition-colors hover:bg-gray-50"
            >
                <Train size={18} className="text-gray-400" />
                رزروهای من
            </button>

            <button
                onClick={() => handleNavigate("/panel/my-payment")}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-right text-[13px] transition-colors hover:bg-gray-50"
            >
                <ReceiptText size={18} className="text-gray-400" />
                تراکنش های من
            </button>

            <button
                onClick={() => handleNavigate("/panel/my-wishlist")}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-right text-[13px] transition-colors hover:bg-gray-50"
            >
                <Heart size={18} className="text-gray-400" />
                مورد علاقه
            </button>

            <button
                onClick={handleLogout}
                disabled={isLoading}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-right text-[13px] transition-colors hover:bg-gray-50 disabled:opacity-50"
            >
                <LogOut size={18} className="text-gray-400" />
                {isLoading ? "در حال خروج..." : "خروج"}
            </button>
        </div>
    );
}

export default DropDownMenu;
