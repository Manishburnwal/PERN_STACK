import express from "express"
import { createUser } from "../controllers/user.controller.js"
import { getUsersWithOrders } from "../controllers/order.controller.js"

const userRouter = express.Router()

userRouter.post("/create",createUser)
userRouter.get("/all",getUsersWithOrders)

export default userRouter