
import type { VillaType } from "@/types/Villa";

export interface VillaFilters {
    province?: VillaType["province"];
    type?: VillaType["type"];
}

export const villaKeys = {
    all: ["villas"] as const, ///  [villas]

    lists: () => [...villaKeys.all, "list"] as const, /// [villas , list]

    list: (filters: VillaFilters = {}) =>
        [...villaKeys.lists(), filters] as const,     /// [villlas , list , {province : tehran}]

    details: () => [...villaKeys.all, "detail"] as const, //[villas , details]

    detail: (id: string) =>
        [...villaKeys.details(), id] as const,
};
