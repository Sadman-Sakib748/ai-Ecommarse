import { Router } from "express";
import auth from "../../middlewares/auth.middleware.js";
import { place, my } from "./order.controller.js";
const r = Router();
r.post("/", auth(), place);
r.get("/my", auth(), my);
export default r;
