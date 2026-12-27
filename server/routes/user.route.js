import express from "express"
import { createProfile, createUser, getUsersWithOrders, getUsersWithProfile } from "../controllers/user.controller.js"

const userRouter = express.Router()

userRouter.post("/create",createUser)
userRouter.get("/all",getUsersWithOrders)
userRouter.get("/all-profile",getUsersWithProfile)
userRouter.post("/create-profile",createProfile)

export default userRouter