import { Router } from "express";
import auth from "../../middlewares/auth.middleware.js";
import { chat } from "./ai.controller.js";
import { recommendProducts } from "./recommendation.controller.js";

const r = Router();
r.post("/chat", auth(), chat);
r.get("/recommend", auth(), recommendProducts);
export default r;
