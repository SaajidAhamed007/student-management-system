import mongoose from "mongoose";
import BaseUser from "./baseUser.model.js";

const staffSchema = new mongoose.Schema({
    subject:{
        type:String,
        required:true
    },
    classes:[{
        type: String,
        ref: "Section",
        required:true
    }],
    DOB:{
        type: Date,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    }
})

const Staff = BaseUser.discriminator("staff",staffSchema);

export default Staff;