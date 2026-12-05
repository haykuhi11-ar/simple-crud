import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { notFoundHandler } from "./middlewares/not-found.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { userRouter } from "./modules/user/user.routes.js";


export const app = express();

app.use(cors({origin: env.CLIENT_URL}));
app.use(express.json({limit: "100kb"}));

app.get("/health", (req, res) => {
    res.status(200).json({status: "ok"});
});

app.use("/users", userRouter);

app.use(notFoundHandler);
app.use(errorHandler);