import BaseUser from "../models/baseUser.model.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { sendVerificationEmail } from "../utils/EmailSender.js";

 export const login = async (req,res) => {
    try {
        const {email,password} = req.body;

        if(!email || !password){
            return res.status(400).json({message:"All fields are required"});
        }

        const user = await BaseUser.findOne({email});

        if(!user){
            return res.status(404).json({message:"User not found"});
        }


        const result = typeof(password)===typeof(user.password)

        if(result===false){
            return res.status(401).json({message:"Invalid credentials"});
        }

        const token = jwt.sign({_id:user._id},process.env.JWT_SECRET,{expiresIn:"7d"});

        res.cookie("token",token,{
            httpOnly:true,
            secure:process.env.NODE_ENV === "production",
            sameSite:"lax",
            maxAge:7*24*60*60*1000
        });

        return res.status(200).json({message:"login successfull",
            user:{
                _id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }
        });

    } catch (error) {
        console.log("LoginError",error)
        return res.status(500).json({message:"Internal server error"})
    }
 }

 export const logout = async (req,res) => {
    res.clearCookie("token",{
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        sameSite:"strict"
    });

    return res.status(200).json({message:"Logged Out Successfully"});
 }

 export const verifyEmail = async (req,res) => {
    try {
        const {token} = req.query;
        if(!token){
            return res.status(400).json({message:"Token Missing"})
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET);

        const user = await User.findOne({email:decoded.email});

        if (!user) return res.status(404).json({message:"User not found"});

        if(user.verified) return res.status(400).json({message:"Already verified"});

        user.verified = true;
        await user.save();

        return res.status(200).json({message:"Email verified successfully"});
    } catch (error) {
        console.log("error in verifiying email",error);
        return res.status(400).json({message:"Invalid or expired token"});
    }
 }

 export const checkAuth = async (req,res) => {
    try {
        return res.status(200).json(req.user);
    } catch (error) {
        console.log("Error in checking auth:",error.message);
        return res.status(401).json({message:"Internal Server Error"});
    }
}