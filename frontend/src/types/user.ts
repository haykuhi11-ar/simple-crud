export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    age: number | null;
    graduationYear: number | null;
    phone: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number
}

export interface ApiSuccess<T> {
    success: true;
    data: T;
    meta: PaginationMeta;
}

export interface ApiErrorBody {
    success: false;
    error: {
        code: string;
        message: string;
        details: { field: string; message: string }[];
    }
}

export interface CreateUserInput {
    firstName: string;
    lastName: string;
    age?: number;
    email: string;
    graduationYear?: number;
    phone?: string;
}

export interface UpdateUserInput {
    firstName?: string;
    lastName?: string;
    email?: string;
    age?: number | null;
    graduationYear?: number | null;
    phone?: string | null;
}