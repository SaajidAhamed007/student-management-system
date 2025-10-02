import mongoose from "mongoose";
import BaseUser from "./baseUser.model.js";

const studentSchema = new mongoose.Schema({
    class:{
        type:String,
        required:true
    },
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

const Student = BaseUser.discriminator("student",studentSchema);
export default Student;