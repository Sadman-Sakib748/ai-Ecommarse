import { Router } from "express";
import auth from "../../middlewares/auth.middleware.js";
import { stats } from "./admin.controller.js";

const r = Router();

// Only admin role can access
r.get("/stats", auth(["admin"]), stats);

export default r;
