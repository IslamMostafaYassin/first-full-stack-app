import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import connectToDB from "./config/db.js";
import logError from "./util/errorLogger.js";
import authRouter from "./routes/authRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";
import asyncHandler from "./util/asyncHandler.js";
import AppError from "./util/AppError.js";

const app = express();

app.use(cors({ credentials: true })); 
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRouter);

app.use(
  asyncHandler(() => {
    throw new AppError(404, "endpoint not found");
  })
);

app.use(errorHandler);

const port = process.env.PORT;

async function runServer() {
  try {
    await connectToDB();
    app.listen(port, () => {
      console.log(`listening on  http://localhost:${port}`);
    });
  } catch (err) {
    logError(err, "runServer");
  }
}

runServer();
