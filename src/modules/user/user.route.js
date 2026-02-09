import { Router } from "express";
import auth from "../../middlewares/auth.middleware.js";
import { profile } from "./user.controller.js";
const r = Router();
r.get("/me", auth(), profile);
export default r;
