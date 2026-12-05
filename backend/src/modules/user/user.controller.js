import { success } from "zod";
import * as userService from "./user.service.js";

export const getUsers = async (req, res) => {
    const { users, meta } = await userService.listUsers(req.validated.query);
    res.status(200).json({ success: true, data: users, meta });
}

export const getUserById = async (req, res) => {
    const user = await userService.getUserById(req.validated.params.id);
    return req.status(200).json({ success: true, data: user });
}

export const createUser = async (req, res) => {
    const user = await userService.createUser(req.validated.body);
    return res.status(201).location(`/api/users/${user.id}`).json({ success: true, data: user });
}

export const updateUser = async (req, res) => {
    const user = await userService.updateUser(req.validated.params.id, req.validated.body);
    res.status(200).json({ success: true, data: user });
}

export const deleteUser = async (req, res) => {
    await userService.deleteUser(req.validated.params.id);
    return res.status(204).send();
};