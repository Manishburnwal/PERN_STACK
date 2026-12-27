import { prisma } from "../configs/db.js";

export const createOrder = async (req,res)=>{
    try {
        const {total, userId} = req.body;
        if(!total || !userId){
            return res.status(400).json({message:"Total and userId are required"})
        }
        const order = await prisma.order.create({
            data:{
                total,
                user:{
                    connect:{
                        id:userId
                    }
                }
            }
        })
        return res.status(201).json(order)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"failed to create order"})
    }
}


export const getUsersWithOrders = async (req,res)=>{
    try {
        const users = await prisma.user.findMany({
            include:{
                order:true
            }
        })
        return res.status(200).json(users)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Failed to fetch users"})
    }
}