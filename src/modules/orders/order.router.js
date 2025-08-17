import { Router } from "express";
import { 
    getHighValueOrders,
    createOrder,
    updateOrder
 } from "./order.controller.js";

const orderRouter = Router();

orderRouter.get("/highvalue", getHighValueOrders);
orderRouter.post("/", createOrder);
orderRouter.patch("/:id", updateOrder);


export default orderRouter;
