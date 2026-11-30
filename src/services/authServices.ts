import {isAxiosError} from "axios";
import axiosInstance from "@/lib/axios";
import {UpadatedProfileFormValues} from "@/validator/userValidator";

export type CurrentUser = {
    _id: string;
    fullName: string;
    email: string;
    phone: string;
    role: "SuperAdmin" | "Admin" | "User";
};


export type UpdateProfileResponse = {
    message: string;
    user: CurrentUser;
};

export const getCurrentUser = async (): Promise<CurrentUser | null> => {
    try {
        const { data } = await axiosInstance.get<CurrentUser>("/api/auth/me");

        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
            return null;
        }

        throw error;
    }
};

export const updateCurrentUser = async (data: UpadatedProfileFormValues): Promise<Partial<UpdateProfileResponse>> => {
    const {data: updatedUser} = await axiosInstance.patch<Partial<UpdateProfileResponse>>(
        "/api/auth/me",
        data
    );

    return updatedUser;
};