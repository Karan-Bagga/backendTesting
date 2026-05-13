import User from "../models/User.js";

import bcrypt from "bcrypt"

export const Register =async (req,res)=>{
    try{
        const {name,email,password} =req.body
        const UserExist = await User.findOne({email})

        if(UserExist){
            return res.json({message:"user already registerd"})
        }

       const hashPassword = await bcrypt.hash(password,10)

       const user = await User.create({name,email,password:hashPassword})

       res.json({success:true,  message:"User registered successfully"})

    }catch(error){
        res.json({error:error.message})
    }
}

export const Login = async (req,res)=>{
    try{
        const {email,password} = req.body
        const user = await User.findOne({email})
        if(!user){
            return res.json({message:"invalid credentials"})
        }
        const passwordMatched = bcrypt.compare(password,user.password)
        if(!passwordMatched){
            res.json({message:"invalid credentials"})
        }
        req.session.userId = user._id
        res.json({message:"logged in "})
    }catch(err){
        res.json({error:err.message})
    }
}