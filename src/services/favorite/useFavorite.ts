import { useQuery } from "@tanstack/react-query";
import { favoriteKeys } from "@/lib/query-keys";
import { getFavorites } from "@/services/favoriteServices";
import {useCurrentUser} from "@/services/auth/useCurrentUser";


export const useFavorites = () => {
    const { data: user, isPending: isUserPending } = useCurrentUser();

    return useQuery({
        queryKey: favoriteKeys.list(),
        queryFn: getFavorites,
        staleTime: 60 * 1000,
        retry: false,
        enabled: !isUserPending && !!user,
    });
};