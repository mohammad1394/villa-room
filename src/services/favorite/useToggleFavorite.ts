
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { favoriteKeys } from "@/lib/query-keys";
import {
    toggleFavorite,
    type FavoriteItem,
} from "@/services/favoriteServices";

type MutationContext = {
    previousFavorites: FavoriteItem[] | undefined;
};

export const useToggleFavorite = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: favoriteKeys.toggle(),
        mutationFn: toggleFavorite,

        onMutate: async (villaId): Promise<MutationContext> => {
            await queryClient.cancelQueries({
                queryKey: favoriteKeys.list(),
            });

            const previousFavorites =
                queryClient.getQueryData<FavoriteItem[]>(
                    favoriteKeys.list()
                );

            if (previousFavorites) {
                const isFavorite = previousFavorites.some(
                    (favorite) => favorite.villaId?._id === villaId
                );

                queryClient.setQueryData<FavoriteItem[]>(favoriteKeys.list(),
                    (oldFavorites = []) => {
                        if (isFavorite) {
                            return oldFavorites.filter(
                                (favorite) =>
                                    favorite.villaId?._id !== villaId
                            );
                        }

                        return [
                            ...oldFavorites,
                            {
                                _id: `temp-${villaId}`,
                                villaId: {
                                    _id: villaId,
                                },
                            },
                        ];
                    }
                );
            }

            return { previousFavorites };
        },

        onError: (_error, _villaId, context) => {
            if (context?.previousFavorites) {
                queryClient.setQueryData(
                    favoriteKeys.list(),
                    context.previousFavorites
                );
            }
        },

        onSettled: async () => {
            await queryClient.invalidateQueries({
                queryKey: favoriteKeys.all,
            });
        },
    });
};
