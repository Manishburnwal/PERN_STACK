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



export const createProfile = async (req,res)=>{
    try {
        const {bio,userId} = req.body
        if(!bio || !userId){
            return res.status(400).json({message:"bio and userId are required"})
        }
        const profile = await prisma.profile.create({
            data:{
                bio,
                user:{
                    connect:{
                        id:userId
                    }
                }
            }
        })
        return res.status(201).json(profile)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Failed to create profile"})
    }
}


export const getUsersWithProfile = async (req,res)=>{
    try {
        const users = await prisma.user.findMany({
            include:{
                profile:true
            }
        })
        return res.status(200).json(users)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Failed to fetch users"})
    }
}

