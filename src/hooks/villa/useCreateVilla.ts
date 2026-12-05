import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createVilla} from "@/services/villaServices";
import {villaKeys} from "@/lib/query-keys";

export const useCreateVilla = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createVilla,

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: villaKeys.lists(),
            });
        },
    });
};