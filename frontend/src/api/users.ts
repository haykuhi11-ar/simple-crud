import type { ApiSuccess, CreateUserInput, PaginationMeta, UpdateUserInput, User } from "../types/user";
import { api } from "./client";

export const getUsers = async (params: { page: number; limit: number }): Promise<{ users: User[]; meta: PaginationMeta}> => {
    const res = await api.get<ApiSuccess<User[]>>("/users", { params });
    return { users: res.data.data, meta: res.data.meta! }
}

export const createUser = async (data: CreateUserInput): Promise<User> => {
    const res = await api.post<ApiSuccess<User>>("/users", data);
    return res.data.data;
}

export const updateUser = async (id: number, data: UpdateUserInput): Promise<User> => {
    const res = await api.patch<ApiSuccess<User>>(`/users/${id}`, data);
    return res.data.data;
}

export const deleteUser = async (id: number): Promise<void> => {
    await api.delete(`/users/${id}`);
}