import axios from "@/lib/axios";

export type CurrentUser = {
    _id: string;
};

export const getCurrentUser = async (): Promise<CurrentUser | null> => {
    try {
        const { data } = await axios.get<CurrentUser>("/api/auth/me");

        return data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
            return null;
        }

        throw error;
    }
};