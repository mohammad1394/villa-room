import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateCurrentUser } from "@/services/authServices";
import { CurrentUser } from "@/services/authServices";

export const useUpdateProfile = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateCurrentUser,

        onSuccess: (updatedUser) => {
            queryClient.setQueryData<CurrentUser | null>(
                ["current-user"],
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