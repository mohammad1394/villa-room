
import {keepPreviousData, useQuery} from "@tanstack/react-query";

import { villaKeys, type VillaFilters } from "@/lib/query-keys";
import { getVillas } from "@/services/villaServices";

export const useVillas = (filters: VillaFilters = {}) => {
    return useQuery({
        queryKey: villaKeys.list(filters),
        queryFn: () => getVillas(filters),
        placeholderData: keepPreviousData,
    });
};
