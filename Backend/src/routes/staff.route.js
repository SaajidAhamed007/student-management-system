import express from "express";
import { verifyToken } from "../middlewares/verifyToken.js";
import { requireRole } from "../middlewares/role.middleware.js";
import * as Staff from "../controllers/staff.controller.js"

const router = express.Router()

router.use(verifyToken,requireRole("staff"))

router.post("/getStudents",Staff.getAllStudentsByClass)

router.post("/getClassesByStaff",Staff.getClassesByStaff)

router.get("/getStudentById/:studentId",Staff.getStudentById);

router.post("/create-homework",Staff.createHomework);

router.get("/get-homeworks",Staff.getHomeworks);

router.get("/get-homework/:homeworkId",Staff.getHomeworkById);

export default router