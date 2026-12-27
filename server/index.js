import express from "express"
import dotenv from "dotenv"
import { connectDb } from "./configs/db.js"
import productRouter from "./routes/product.route.js"
import userRouter from "./routes/user.route.js"
import orderRouter from "./routes/order.route.js"
dotenv.config()

const app = express()
app.use(express.json())

app.get("/",(req,res)=>{
    res.json("Hello from server")
})

const PORT = process.env.PORT

app.use("/product", productRouter)
app.use("/user",userRouter)
app.use("/order",orderRouter)

app.listen(PORT,()=>{
    console.log(`server started on ${PORT}`)
    connectDb();
})