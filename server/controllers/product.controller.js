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


export const updateProduct = async (req,res)=>{
    try {
        const id = Number(req.params.id)
        const {name, price} = req.body
        const product = await prisma.product.update({
            where:{id},
            data:{
                name, price: price === undefined ? undefined : Number(price)
            }
        })
        return res.status(200).json({
            message:"product updated",
            product
        })
    } catch (error) {
        console.log(error)
        if(error.code === "P2025"){
            return res.status(500).json({message:"product not found"})
        }
        return res.status(500).json("failed to update product")
    }
}


export const deleteProduct = async (req,res)=>{
    try {
        const id = Number(req.params.id)
        const product = await prisma.product.delete({
            where:{id}
        })

        return res.status(200).json({
            message:"product deleted", product
        })
    } catch (error) {
        console.log(error)
        if(error.code === "P2025"){
            return res.status(500).json({message:"product not found"})
        }
        return res.status(500).json("failed to delete product")
    }
}


export const filterProduct = async (req,res)=>{
    try {
        const minPrice = Number(req.query.price) || 0;
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 6;
        const products = await prisma.product.findMany({
            where:{
                price:{
                    gte: minPrice
                }
            },
            orderBy:{
                price:"asc"
            },
            skip:(page-1)*limit,
            take:limit
        })

        return res.status(200).json(products)
        
    } catch (error) {
        console.log(error)
        return res.status(500).json("failed to filter products")
    }
}


export const createCategory = async (req,res)=>{
    try {
        const {name} = req.body;
        if(!name){
            return res.status(400).json({message:"Category name is required"})
        }
        const category = await prisma.category.create({
            data:{name}
        })
        return res.status(201).json({message:"Category added", category})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Failed to add category"})
    }
}


export const updateProductCategories = async (req,res)=>{
    try {
        const {productId, categoryIds} = req.body
        if(!productId || !categoryIds){
            return res.status(400).json({message:"CategoryIds and productId are required"})
        }
        const product = await prisma.product.update({
            where:{
                id:Number(productId)
            },
            data:{
                categories:{
                    connect: categoryIds.map((id)=>({
                        id:Number(id)
                    }))
                },
            },
            include:{
                categories:true
            }
        })
        return res.status(200).json(product)
    } catch (error) {
        return res.status(500).json({message:"Failed to add product's categories"})
    }
}


export const getProductStats = async (req,res)=>{
    try {
        const stats = await prisma.product.aggregate({
            _count:{
                id:true
            },
            _avg:{
                price:true
            },
            _max:{
                price:true
            },
            _min:{
                price:true
            },
            _sum:{
                price:true
            }
        })
        return res.status(200).json(stats)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"failed to fetch stats"})
    }
}