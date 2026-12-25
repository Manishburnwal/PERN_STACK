import { prisma } from "../configs/db.js";

export const createProduct = async (req,res)=>{
    try {
        const {name,price} = req.body;
        if(!name || price == undefined){
            return res.status(400).json({message:"name and price are required"})
        }
        const product = await prisma.product.create({
            data:{
                name,
                price:Number(price)
            }
        })
        return res.status(201).json(product)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"create product error"})
    }
}


export const getProducts = async (req,res)=>{
    try {
        const products = await prisma.product.findMany()
        return res.status(200).json(products)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"failed to get products"})
    }
}


export const getProductById = async (req,res)=>{
    try {
        const id = Number(req.params.id)
        const product = await prisma.product.findUnique({
            where:{
                id
            }
        })
        if(!product){
            return res.status(400).json({message:"product not found"})
        }
        return res.status(200).json(product)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"failed to get product"})
    }
}