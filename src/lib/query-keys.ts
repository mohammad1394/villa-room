
import type { VillaType } from "@/types/Villa";

export interface VillaFilters {
    province?: VillaType["province"];
    type?: VillaType["type"];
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
