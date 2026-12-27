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


