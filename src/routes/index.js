import { Router } from "express";
import productRouter from "../modules/products/product.router.js";
import customerRouter from "../modules/customers/customer.router.js";
import orderRouter from "../modules/orders/order.router.js";

const router = Router();

router.use("/products", productRouter);
router.use("/customers", customerRouter);
router.use("/orders", orderRouter);

export default router;
