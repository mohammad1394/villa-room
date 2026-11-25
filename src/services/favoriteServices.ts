
import axios from "@/lib/axios";

import type { VillaType } from "@/types/Villa";

export type FavoriteItem = {
    _id: string;
    villaId: Pick<VillaType, "_id"> | VillaType | null;
};

type ToggleFavoriteResponse = {
    message: string;
    isFavorite: boolean;
};

export const getFavorites = async (): Promise<FavoriteItem[]> => {
    const { data } = await axios.get<FavoriteItem[]>("/api/favorite");

    return data;
};

export const toggleFavorite = async (
    villaId: string
): Promise<ToggleFavoriteResponse> => {
    const { data } = await axios.post<ToggleFavoriteResponse>(
        "/api/favorite",
        { villaId }
    );

    return data;
};
