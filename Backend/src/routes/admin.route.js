import express from "express";
import { verifyToken } from "../middlewares/verifyToken.js";
import { requireRole } from "../middlewares/role.middleware.js";
import * as Admin from "../controllers/admin.controller.js"

const router = express.Router();

router.use(verifyToken,requireRole("admin"));

router.post("/add-student",Admin.addStudent)

router.post("/add-staff",Admin.addStaff);

router.get("/get-students/:classname",Admin.getStudentsByClass)

router.get("/get-staffs",Admin.getAllStaff);

router.get("/getStudentById/:studentId",Admin.getStudentById);

router.get("/getStaffById/:staffId",Admin.getStaffById);

router.get("/getClass/:currentClass",Admin.getUsersByClass);

router.put("/removeClassStaff/:staffId",Admin.RemoveClassStaff);

router.post("/createAnnouncement",Admin.createAnnouncement);

router.get("/getAllAnnouncements",Admin.getAllAnnouncements);

router.get("/getAnnouncementById/:msgId",Admin.getAnnouncementById);

router.put("/update-staff/:staffId",Admin.updateStaffById);


export default router;