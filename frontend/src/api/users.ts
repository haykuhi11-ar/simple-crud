import type { ApiSuccess, CreateUserInput, UpdateUserInput, User } from "../types/user";
import { api } from "./client";

export const getUsers = async (params: { page: number; limit: number }) => {
    const res = await api.get<ApiSuccess<User[]>>("/", { params });
    return res.data;
}

export const createUser = async (data: CreateUserInput): Promise<User> => {
    const res = await api.post<ApiSuccess<User>>("/", data);
    return res.data.data;
}

export const updateUser = async (id: number, data: UpdateUserInput): Promise<User> => {
    const res = await api.patch<ApiSuccess<User>>(`/${id}`, data);
    return res.data.data;
}

export const deleteUser = async (id: number): Promise<void> => {
    await api.delete(`/${id}`);
}