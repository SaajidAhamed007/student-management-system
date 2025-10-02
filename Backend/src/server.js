import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.route.js";
import adminRouter from "./routes/admin.route.js";
import staffRouter from "./routes/staff.route.js";
import { connectDB } from "./utils/db.config.js";
import cookieParser from "cookie-parser"
import dotenv from "dotenv";
import Staff from "./models/staff.model.js";

dotenv.config();

const app = express();
app.use(cookieParser());
app.use(express.json({limit:"10mb"}));
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));

app.use("/api/auth",authRouter)
app.use("/api/admin",adminRouter)
app.use("/api/staff",staffRouter)

const PORT = process.env.PORT;
app.listen(PORT, async () => {
  try {
    await connectDB();
    console.log(`Server is listening on port ${PORT}`);
  } catch (error) {
    console.log("Failed to connect to DB",error);
    process.exit(1);
  }
});