import { z } from "zod";

const currentYear = new Date().getFullYear();

const firstName = z.string().trim().min(2).max(50);
const lastName = z.string().trim().min(2).max(100);
const email = z.string().trim().toLowerCase().email().max(254);
const age = z.number().int().min(1).max(120);
const graduationYear = z.number().int().min(1950).max(currentYear);
const phone = z.string().trim().regex(/^\+?[0-9\s\-()]{7,20}$/, "Invalid phone number");

export const createUserSchema = z.object({
    firstName,
    lastName,
    email,
    age: age.optional(),
    graduationYear: graduationYear.optional(),
    phone: phone.optional()
}).strict();

export const updateUserSchema = z.object({
    firstName: firstName.optional(),
    lastName: lastName.optional(),
    email: email.optional(),
    age: age.nullable().optional(),
    graduationYear: graduationYear.nullable().optional(),
    phone: phone.nullable().optional()
})
.strict()
.refine((data) => Object.keys(data).length > 0, { message: "At least one field must be provided" })

export const listUsersQuerySchema = z.object({
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(50).default(10)
}).strict();

export const userIdSchema = z.object({
    id: z.coerce.number().int().positive()
});