import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import express from "express";

const userRouter = express.Router();

userRouter.post("/register",async(req,res) => {
  try {
    const {name,email,password} = req.body;
    if(!name || !email || !password){
      return res.status(515).json({success:false,message:"All field required"})
    }
    const userExist = await User.findOne({email});
    if(userExist){
      return res.status(200).json({success:false,message:"User Already Register"})
    }

    const hashPassword = await bcrypt.hash(password,10)

    const newUser = await User.create({name,email,password:hashPassword})
    return res.status(200).json({newUser,success:true,message:"User Register SuccesFully"})
  } catch (error) {
    return res.status(400).json({success:false,message:error.message})
  }
})

userRouter.post("/login",async(req,res) => {
  try {
    const {email,password} = req.body;
    if(!email || !password){
      return res.status(400).json({success:false,message:"email password are required"})
    }
    const userExist = await User.findOne({email});
    if(!email){
      return res.status(404).json({success:false,message:"User Not Register"})
    }

    const comparePassword = bcrypt.compare(password,userExist.password)
    if(!comparePassword){
      return res.status(401).json({success:false,message:"password is not valid"})
    }

    const token = await jwt.sign({id:userExist._id},"cvadcdvv",{expiresIn:"3d"})
    return res.status(200).json({userExist,success:true,message:`${userExist.name} Login SuccesFully`})
  } catch (error) {
    return res.status(500).json({success:false,message:error.message})
  }
})

export default userRouter;