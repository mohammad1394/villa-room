import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "@/services/authServices";
import {authKeys} from "@/lib/query-keys";

export const useCurrentUser = () => {
    return useQuery({
        queryKey: authKeys.currentUser(),
        queryFn: getCurrentUser,
        staleTime: 60 * 1000,
        retry: false,
        refetchOnWindowFocus: true,
    });
};