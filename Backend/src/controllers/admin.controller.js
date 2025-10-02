import User from "../models/baseUser.model.js";
import Announcement from "../models/announcement.model.js";
import Staff from "../models/staff.model.js";
import Student from "../models/student.model.js";
import bcrypt from "bcryptjs";

export const addStudent = async (req,res) => {
  try{
    const {name,email,password,studentClass,DOB,phone,address} = req.body;

    const student =await Student.findOne({email});
    console.log(student)

    if(student){
      return res.status(409).json({message:"student already exists"});
    }

    const hashedPassword = await bcrypt.hash(password,10);

    const newStudent = new Student({
      name,
      email,
      password:hashedPassword,
      class:studentClass,
      DOB,
      phone,
      address
    });

    await newStudent.save();

    return res.status(200).json({message:"Student added successfully",student:newStudent});
  } catch (error) {
    console.log(error)
    return res.status(500).json({message:"Internal server error"})
  }
}

export const addStaff = async (req,res) => {
  try{
    const {name,email,password,subject,DOB,phone,address} = req.body;

    const staff =await Staff.findOne({email});
    console.log(staff)

    if(staff){
      return res.status(409).json({message:"staff already exists"});
    }

    const hashedPassword = await bcrypt.hash(password,10);

    const newStaff = new Staff({
      name,
      email,
      password:hashedPassword,
      subject,
      DOB,
      phone,
      address
    });

    await newStaff.save();

    return res.status(200).json({message:"Staff added successfully",staff:newStaff});
  } catch (error) {
    return res.status(500).json({message:"Internal server error"})
  }

  /* const token = jwt.sign({email:newUser.email},process.env.JWT_SECRET,{expiresIn:"1d"});

        console.log()

        await sendVerificationEmail(newUser.email,token);*/
}

export const getStudentsByClass = async (req,res) => {
    try {
      const {classname} = req.params;
        const students = await Student.find({class:classname});
        res.status(200).json(students);
    } catch (error) {
        console.log(error.message)
        console.log("Error in getting student")
        return res.status(500).json({message:"Internal Server Error"})
    }
}

export const getStaffById = async (req,res) => {
  try {
    const { staffId } = req.params;
    const staff = await Staff.findById(staffId);
    return res.status(200).json(staff);
  } catch (error) {
    res.status(500).json({message:"Internal server error"})
  }
}

export const getStudentById = async (req,res) => {
  try{
    const { studentId } = req.params;
    const student = await Student.findById(studentId);

    res.status(200).json(student);
  } catch (error) {
    return res.status(500).json({message:"Internal server error"})
  }
}

export const getAllStaff = async (req,res) => {
    try {
       
        const staffs = await Staff.find();
        res.status(200).json(staffs);
    } catch (error) {
        return res.status(500).json({message:"Internal server error"})
    }
}

export const getUsersByClass = async (req,res) => {
  try {
    const {currentClass} = req.params;
    const students = await Student.find({class:currentClass});
    const staffs = await Staff.find({classes:currentClass})
    console.log(staffs)
    return res.status(200).json({students,staffs})
  } catch (error) {
    console.log(error)
    return res.status(500).json({message:"Internal server error"})
  }
}

export const RemoveClassStaff = async(req,res) => {
  try {
    const { staffId } = req.params;
    const { selectedClass } = req.body;

    await Staff.findByIdAndUpdate(
      staffId,
      { $pull: { classes: selectedClass } },
      { new: true }
    )

    res.status(200).json({message:"Staff Removed Successfully"});
  } catch (error) {
    return res.status(500).json({message:"Internal server error"});
  }
}

export const createAnnouncement = async (req,res) => {
  try {
    const { title,recipient, message,file } = req.body;


    const announcement = new Announcement({
      title,
      message,
      recipient,
      file: file? file : null
    })

    await announcement.save();

    return res.status(200).json({message:"Announcement created successfully"});
  } catch (error) {
    console.log("error in creating announcement",error);
    return res.status(500).json({message:"Internal server error"});
  }
}

export const getAllAnnouncements = async (req,res) => {
  const announcements = await Announcement.find()
  res.status(200).json({announcements,message:"dnjefnjnfj"})
}

export const getAnnouncementById = async (req,res) => {
  const {msgId} = req.params;
  const announcement = await Announcement.findById(msgId)
  res.status(200).json({announcement});
}

export const updateStaffById = async (req,res) => {
  const { staffId } = req.params;
  const  updatedData  = req.body;

  console.log(updatedData)
  try {
    const updatedStaff = await Staff.findByIdAndUpdate(staffId, updatedData, {
      new: true,
      runValidators: true,
    });

    if (!updatedStaff) {
      return res.status(404).json({ message: 'Staff not found' });
    }

    res.status(200).json(updatedStaff);
  } catch (error) {
    console.error("Error updating staff:", error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}

