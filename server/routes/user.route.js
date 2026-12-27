import express from "express"
import { createProfile, createUser } from "../controllers/user.controller.js"
import { getUsersWithOrders } from "../controllers/order.controller.js"

const userRouter = express.Router()

userRouter.post("/create",createUser)
userRouter.get("/all",getUsersWithOrders)
userRouter.post("/create-profile",createProfile)

export default userRouter