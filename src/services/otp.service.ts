import OTP from "../models/otp.model"
import {generateOTP} from "../utils/generateOTP"

export const createOTP = async (userId:string) => {

  const otp = generateOTP()

  const expires = new Date()
  expires.setMinutes(expires.getMinutes()+5)

  await OTP.create({
    userId,
    otp,
    expiresAt:expires
  })

  console.log("OTP:", otp)

  return otp
}