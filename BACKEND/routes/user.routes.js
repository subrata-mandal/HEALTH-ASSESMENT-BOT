import express from "express";
import { replyToAssistant } from "../controllers/assistant.controllers.js";
import { getCurrentUser, submitAssessment } from "../controllers/user.controllers.js";
import isAuth from "../middlewares/isAuth.js";

const userRouter = express.Router();
userRouter.get("/current", isAuth, getCurrentUser);
userRouter.post("/assessment", isAuth, submitAssessment);
userRouter.post("/assistant", isAuth, replyToAssistant);

export default userRouter;