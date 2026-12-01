import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
    PORT: z.coerce.number().int().default(3000),
    CLIENT_URL: z.url().default("http://localhost:5173"),
    DATABASE_URL: z.string().startsWith("postgresql://")
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
    console.error("Invalid enviroment variables: ");

    for (const issue of result.error.issues) {
        console.error(`${issue.path.join(".")}: ${issue.message}`);
    }

    throw new Error("Enviroment validation failed");
}

export const env = Object.freeze(result.data);
