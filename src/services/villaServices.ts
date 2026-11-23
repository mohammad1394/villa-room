
import axios from "@/lib/axios";
import type { VillaType } from "@/types/Villa";

export const getVillas = async (): Promise<VillaType[]> => {
    const { data } = await axios.get<{ villas: VillaType[] }>("/api/villa");

    return data.villas;
};

export const getVilla = async (id: string): Promise<VillaType> => {
    const { data } = await axios.get<{ villa: VillaType }>(`/api/villa/${id}`);

    return data.villa;
};
