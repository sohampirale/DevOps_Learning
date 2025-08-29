import { prisma } from "db/client";
import express from "express"
const app = express()

app.get("/users",async (req,res)=>{
    const users = await prisma.user.findMany()
    return res.status(200).json({
        users
    })
})

app.post("/users",async(req,res)=>{
    try {
        await prisma.user.create({
            data:{
                username:Math.random().toString(),
                password:Math.random().toString()
            }
        })
        return res.status(201).json({
            message:"User created successfully"
        })
    } catch (error) {
        return res.status(500).json({
            message:"Failed o create the user"
        })
    }

})

console.log("Hello via Bunnnn!");

app.listen(3000,()=>{
    console.log('Server running on port 3000');
})