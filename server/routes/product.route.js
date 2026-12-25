import express from "express"
import { createProduct, getProductById, getProducts } from "../controllers/product.controller.js"

const productRouter = express.Router()

productRouter.post("/create",createProduct)
productRouter.get("/all",getProducts)
productRouter.get("/get/:id",getProductById)

export default productRouter