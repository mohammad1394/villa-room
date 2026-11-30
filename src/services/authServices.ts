import axios, {isAxiosError} from "axios";

export type CurrentUser = {
    _id: string;
    fullName: string;
    email: string;
    phone: string;
    role: "SuperAdmin" | "Admin" | "User";
};

export const getCurrentUser = async (): Promise<CurrentUser | null> => {
    try {
        const { data } = await axios.get<CurrentUser>("/api/auth/me");

        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            return null;
        }

        throw error;
    }
};