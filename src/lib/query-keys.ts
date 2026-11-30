
import type { VillaType } from "@/types/Villa";

export interface VillaFilters {
    province?: VillaType["province"];
    type?: VillaType["type"];
    minCapacity?: number;
    maxCapacity?: number;
    minPrice?: number;
    maxPrice?: number;
    sort?: "newest" | "price_asc" | "price_desc" | "rating_desc";
}

export const villaKeys = {
    all: ["villas"] as const, ///  [villa]

    lists: () => [...villaKeys.all, "list"] as const,

    list: (filters: VillaFilters = {}) =>
        [...villaKeys.lists(), filters] as const,

    details: () => [...villaKeys.all, "detail"] as const,

    detail: (id: string) =>
        [...villaKeys.details(), id] as const,
};


export const favoriteKeys = {
    all: ["favorites"] as const,
    lists: () => [...favoriteKeys.all, "list"] as const,
    list: () => [...favoriteKeys.lists()] as const,
    toggle: () => [...favoriteKeys.all, "toggle"] as const,
};


export const authKeys = {
    all: ["auth"] as const,
    currentUser: () => [...authKeys.all, "current-user"] as const,
};