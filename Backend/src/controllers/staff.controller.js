import Homework from "../models/homeworks.model.js"
import Staff from "../models/staff.model.js"
import Student from "../models/student.model.js"



export const getAllStudentsByClass = async (req,res) => {
    try {
        const {selectedClass} = req.body;
        const students = await Student.find({class:selectedClass})
        res.status(200).json(students)
    } catch (error) {
        console.log(error)
    }
}

export const getClassesByStaff = async (req,res) => {
    try {
        const { staffId } = req.body;
        const staff = await Staff.findById(staffId)
        if (!staff) {
            return res.status(404).json({ message: "Staff not found" });
        }
        res.json({ classes: staff.classes });
    } catch (error) {
        console.log(error)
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

export const createHomework = async (req,res) => {
    try {
        const { title,description,dueDate,subject,staff,studentClass } = req.body;


        const newHomework = new Homework({
            title,
            description,
            dueDate,
            subject,
            staff,
            studentClass
        })

        await newHomework.save();

        return res.status(200).json({message:"Homework Created Successfully",homework:newHomework});
    } catch (error) {
        console.log(error.message);
        return res.status(500).json("Internal Server Error")
    }
}

export const getHomeworks = async (req,res) => {
    try {
        const { staffId,selectedClass } = req.query;
        console.log(staffId,selectedClass)
        if (!staffId || !selectedClass) {
            return res.status(400).json({ message: "Missing staffId or selectedClass" });
        }

        const homeworks = await Homework.find({
        staff: staffId,
        studentClass: selectedClass,
        }).sort({ dueDate: -1 });

        console.log(homeworks);

        return res.status(200).json({ homeworks });
    } catch (error) {
        console.log(error.response);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

export const getHomeworkById = async (req,res) => {
    try {
        const {homeworkId} = req.params;
        const homework = await Homework.findById(homeworkId);
        console.log(homework)
        return res.status(200).json({homework:homework});
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Internal Server Error"});
    }
}