import { Router } from "express";

import { register, login } from "../controllers/authController.js";
import asyncHandler from "../util/asyncHandler.js";

const authRouter = Router();

authRouter.post("/register", asyncHandler(register));
authRouter.post("/login", asyncHandler(login));

export default authRouter;
