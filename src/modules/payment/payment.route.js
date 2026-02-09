import { Router } from "express";
import auth from "../../middlewares/auth.middleware.js";
import { createPaymentIntent } from "./payment.controller.js";

const router = Router();

// Authenticated users can create payment
router.post("/intent", auth(), createPaymentIntent);

export default router;
