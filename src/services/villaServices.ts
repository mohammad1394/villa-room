
import axios from "@/lib/axios";
import type { VillaType } from "@/types/Villa";
import type { VillaFilters } from "@/lib/query-keys";
import {CreateVillaFormOutput} from "@/validator/villaValidator";
import axiosInstance from "@/lib/axios";


export const getVillas = async (
    filters: VillaFilters = {}
): Promise<VillaType[]> => {
    const { data } = await axios.get<{ villas: VillaType[] }>(
        "/api/villa",
        {
            params: filters,
        }
    );

    return data.villas;
};
export const getVilla = async (id: string): Promise<VillaType> => {
    const { data } = await axios.get<{ villa: VillaType }>(`/api/villa/${id}`);

    return data.villa;
};

export const createVilla = async (formData: FormData) => {
    const { data } = await axiosInstance.post(
        "/api/admin/villas",
        formData
    );

    return data;
};

