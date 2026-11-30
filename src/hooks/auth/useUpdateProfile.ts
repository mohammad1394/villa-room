import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateCurrentUser } from "@/services/authServices";
import { CurrentUser } from "@/services/authServices";
import {authKeys} from "@/lib/query-keys";

export const useUpdateProfile = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateCurrentUser,

        onSuccess: (updatedUser) => {
            queryClient.setQueryData<CurrentUser | null>(
                authKeys.currentUser(),
                (oldUser) => {
                    if (!oldUser) return null;

                    return {
                        ...oldUser,
                        ...updatedUser,
                    };
                }
            );
        },
    });
};