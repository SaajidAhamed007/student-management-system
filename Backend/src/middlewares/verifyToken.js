import jwt, { decode } from "jsonwebtoken"
import BaseUser from "../models/baseUser.model.js";

export const verifyToken = async (req,res,next) => {
    const token =req.cookies.token
    if(!token){
        return res.status(401).json({ message:"Access denied. No token provided"});
    }
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const user = await BaseUser.findById(decoded._id)
        if (!user) return res.status(401).json({ message: "User not found" });

        req.user=user;
        next();
    } catch (error) {
        console.log(error);
        return res.status(403).json({message:"Invalid or expired token"});
    }
}