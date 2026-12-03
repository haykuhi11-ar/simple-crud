import { Router } from "express";
import { validation } from "../../middlewares/validate.middleware.js";
import {
    createUserSchema,
    listUsersQuerySchema,
    updateUserSchema,
    userIdSchema
} from "./user.validator.js";
import { getUsers } from "./user.controller.js";
import {
    createUser,
    deleteUser,
    getUserById,
    updateUser
} from "./user.service.js";

export const userRouter = Router();

userRouter.get("/", validation(listUsersQuerySchema, "query"), getUsers);
userRouter.get("/:id", validation(userIdSchema, "params"), getUserById);
userRouter.post("/", validation(createUserSchema), createUser);
userRouter.patch("/:id", validation(userIdSchema, "params"), validation(updateUserSchema), updateUser);
userRouter.delete("/:id", validation(userIdSchema, "params"), deleteUser);