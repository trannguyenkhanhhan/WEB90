import { Router } from "express";
import { 
    getAllCustomer,
    getCustomerById,
    getOrderByCustomerId,
    createCustomer,
    deleteCustomer

 } from "./customer.controller.js";

const customerRouter = Router();

customerRouter.get("/", getAllCustomer);
customerRouter.get("/:id", getCustomerById)
customerRouter.get("/:id/orders", getOrderByCustomerId)
customerRouter.post("/", createCustomer)
customerRouter.delete("/:id", deleteCustomer)

export default customerRouter;
