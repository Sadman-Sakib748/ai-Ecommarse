import { Router } from "express";
import auth from "../../middlewares/auth.middleware.js";
import { create, all } from "./product.controller.js";
const r = Router();
r.get("/", all);
r.post("/", auth(["admin"]), create);
export default r;
