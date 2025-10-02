import mongoose from "mongoose";
import {hideFields} from "../utils/hideFields.js";

const options = { discriminatorKey: "role", timestamps: true };

const baseUserSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type: String,
        enum: ["student", "teacher", "admin"],
        default: "student",
        required:true
    },
    verified:{
        type:Boolean,
        default:false
    },
    profilePic:{
        type:String
    }
},options);

baseUserSchema.virtual("submissions",{
    ref:"Submission",
    localField:"_id",
    foreignField:"submittedBy"
});

hideFields(baseUserSchema,["password","__v"])

const BaseUser = mongoose.model("BaseUser",baseUserSchema)

export default BaseUser;