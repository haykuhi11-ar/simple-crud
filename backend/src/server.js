import { env } from "./config/env.js";
import { app } from "./app.js";
import { prisma } from "./config/prisma.js";

const server = app.listen(env.PORT, () => {
    console.log(`Server running on PORT ${env.PORT}`);
});

const shutdown = (signal) => {
    console.log(`${signal} received. Shutting down ...`);

    server.close(async () => {
        await prisma.$disconnect();
        console.log("Database connection closed.");
        process.exit(0);
    });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

process.on("unhandledRejection", (reason) => {
    console.error("Unhandler rejection: ", reason);
    server.close(() => process.exit(1));
});

process.on("uncaughtException", (error) => {
    console.error("Uncaught exeption: ", error);
    process.exit(1);
})