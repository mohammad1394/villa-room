import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "@/services/authServices";

export const useCurrentUser = () => {
    return useQuery({
        queryKey: ["current-user"],
        queryFn: getCurrentUser,
        staleTime: 60 * 1000,
        retry: false,
        refetchOnWindowFocus: true,
    });
};