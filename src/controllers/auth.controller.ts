import {Request,Response} from "express"
import User from "../models/user.model"
import OTP from "../models/otp.model"
import RefreshToken from "../models/refreshToken.model"

import {hashPassword,comparePassword} from "../utils/hashPassword"
import {generateAccessToken,generateRefreshToken} from "../services/token.service"
import {createOTP} from "../services/otp.service"

export const register = async (req:Request,res:Response)=>{

  const {name,email,phone,password} = req.body

  const existing = await User.findOne({email})

  if(existing){
    return res.status(400).json({message:"User exists"})
  }

  const hashed = await hashPassword(password)

  const user = await User.create({
    name,email,phone,password:hashed
  })

  await createOTP(user.id)

  res.json({
    message:"User registered. Verify OTP"
  })
}


export const verifyOTP = async (req:Request,res:Response)=>{

  const {email,otp} = req.body

  const user = await User.findOne({email})

  if(!user) return res.status(404).json({message:"User not found"})

  const record = await OTP.findOne({userId:user.id,otp})

  if(!record) return res.status(400).json({message:"Invalid OTP"})

  if(record.expiresAt < new Date()){
    return res.status(400).json({message:"OTP expired"})
  }

  user.isVerified = true
  await user.save()

  res.json({message:"Account verified"})
}


export const login = async (req:Request,res:Response)=>{

  const {email,password} = req.body

  const user = await User.findOne({email})

  if(!user) return res.status(400).json({message:"User not found"})

  const valid = await comparePassword(password,user.password)

  if(!valid){
    return res.status(400).json({message:"Invalid password"})
  }

  const accessToken = generateAccessToken(user.id)
  const refreshToken = generateRefreshToken(user.id)

  await RefreshToken.create({
    userId:user.id,
    token:refreshToken
  })

  res.json({
    accessToken,
    refreshToken
  })
}


export const refreshToken = async (req:Request,res:Response)=>{

  const {token} = req.body

  const stored = await RefreshToken.findOne({token})

  if(!stored){
    return res.status(403).json({message:"Invalid refresh token"})
  }

  const accessToken = generateAccessToken(stored.userId.toString())

  res.json({accessToken})
}


export const logout = async (req:Request,res:Response)=>{

  const {token} = req.body

  await RefreshToken.deleteOne({token})

  res.json({message:"Logged out"})
}


export const me = async (req:Request,res:Response)=>{

  const userId = (req as any).user.id

  const user = await User.findById(userId).select("-password")

  res.json(user)
}