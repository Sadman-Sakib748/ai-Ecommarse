import { Router } from "express";

import auth from "./modules/auth/auth.route.js";
import users from "./modules/user/user.route.js";
import products from "./modules/product/product.route.js";
import orders from "./modules/order/order.route.js";
import payment from "./modules/payment/payment.route.js";
import admin from "./modules/admin/admin.route.js";
import ai from "./modules/ai/ai.route.js";
import r from "./modules/admin/admin.route.js";

const router = Router();
router.use("/admin", r);
router.use("/auth", auth);
router.use("/users", users);
router.use("/products", products);
router.use("/orders", orders);
router.use("/payment", payment);
router.use("/admin", admin);
router.use("/ai", ai);

export default router;
