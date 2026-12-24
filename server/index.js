import express from "express"
import dotenv from "dotenv"
import { connectDb } from "./configs/db.js"
import productRouter from "./routes/product.route.js"
dotenv.config()

const app = express()
app.use(express.json())

app.get("/",(req,res)=>{
    res.json("Hello from server")
})

const PORT = process.env.PORT

app.use("/product", productRouter)

app.listen(PORT,()=>{
    console.log(`server started on ${PORT}`)
    connectDb();
})