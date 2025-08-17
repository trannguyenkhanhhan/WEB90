import { Router } from "express";
import {
    getProductsByPrice
} from "./product.controller.js";

const productRouter = Router();

productRouter.get("/", getProductsByPrice);


export default productRouter;
