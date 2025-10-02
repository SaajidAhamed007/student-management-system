import mongoose from "mongoose";
import BaseUser from "./baseUser.model.js";

const adminSchema = new mongoose.Schema({

})

const Admin = BaseUser.discriminator("admin",adminSchema)
export default Admin;