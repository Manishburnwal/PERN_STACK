import express from "express"
import { createCategory, createProduct, deleteProduct, filterProduct, getProductById, getProducts, getProductStats, updateProduct, updateProductCategories } from "../controllers/product.controller.js"

const productRouter = express.Router()

productRouter.post("/create",createProduct)
productRouter.get("/all",getProducts)
productRouter.get("/get/:id",getProductById)
productRouter.put("/update/:id",updateProduct)
productRouter.delete("/delete/:id",deleteProduct)
productRouter.get("/filter",filterProduct)
productRouter.post("/create-category",createCategory)
productRouter.put("/update-categories",updateProductCategories)
productRouter.get("/get-stats",getProductStats)

export default productRouter