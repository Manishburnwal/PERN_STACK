import express from "express"
import { createProduct, deleteProduct, filterProduct, getProductById, getProducts, updateProduct } from "../controllers/product.controller.js"

const productRouter = express.Router()

productRouter.post("/create",createProduct)
productRouter.get("/all",getProducts)
productRouter.get("/get/:id",getProductById)
productRouter.put("/update/:id",updateProduct)
productRouter.delete("/delete/:id",deleteProduct)
productRouter.get("/filter",filterProduct)

export default productRouter