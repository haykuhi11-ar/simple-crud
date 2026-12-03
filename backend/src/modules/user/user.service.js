import { Prisma } from "../../generated/prisma/index.js";
import { prisma } from "../../config/prisma.js";
import { ConflictError, NotFoundError } from "../../errors/http-errors.js";
import { ERROR_CODES } from "../../errors/error-codes.js";


const handlerPrismaError = (error) => {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2002") {
            throw new ConflictError("Email already exists", ERROR_CODES.EMAIL_ALREADY_EXISTS);
        }

        if (error.code === "P2025") {
            throw new NotFoundError("User not found", ERROR_CODES.USER_NOT_FOUND);
        }
    }
    throw error;
}

export const listUsers = async ({ page, limit }) => {
    const [users, total] = await prisma.$transaction([
        prisma.user.findMany({
            skip: (page - 1) * limit,
            take: limit,
            orderBy: { createdAt: "desc" }
        }),
        prisma.user.count()
    ]);

    return {
        users,
        meta: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    }
}

export const getUserById = async (id) => {
    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
        throw new NotFoundError("User not found", ERROR_CODES.USER_NOT_FOUND);
    }
    return user;
}

export const createUser = async (data) => {
    try {
        return await prisma.user.create({ data });
    } catch (error) {
        handlerPrismaError(error);
    }
}

export const updateUser = async (id, data) => {
    try {
        return await prisma.user.update({ where: { id }, data });
    } catch (error) {
        handlerPrismaError(error);
    }
}

export const deleteUser = async (id) => {
    try {
        await prisma.user.delete({ where: { id } });
    } catch (error) {
        handlerPrismaError(error);
    }
}