
import { useQuery } from "@tanstack/react-query";
import { favoriteKeys } from "@/lib/query-keys";
import { getFavorites } from "@/services/favoriteServices";

export const useFavorites = () => {
    return useQuery({
        queryKey: favoriteKeys.list(),
        queryFn: getFavorites,
        staleTime: 60 * 1000,
        retry: false,
    });
};
