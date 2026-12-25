import express from "express"
import { createProduct, getProducts } from "../controllers/product.controller.js"

const productRouter = express.Router()

productRouter.post("/create",createProduct)
productRouter.get("/all",getProducts)

export default productRouter