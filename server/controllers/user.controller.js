import { prisma } from "../configs/db.js";

export const createUser = async (req,res)=>{
    try {
        const {name, email, age} = req.body;
        if(!name || !email){
            return res.status(400).json({message:"Name and email are required"})
        }
        const user = await prisma.user.create({
            data:{
                name,email,age
            }
        })
        return res.status(201).json(user)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Failed to create user"})
    }
}