import React, { useEffect, useState } from "react";
import { useStaffStore } from "../../store/useStaffStore";
import { useAuthStore } from "../../store/useAuthStore";
import { Link } from "react-router-dom";
import { useHomeworkStore } from "../../store/useHomeworkStore";

const ManageHomework = () => {

    const homeworkData = [
  {
    _id: "1",
    title: "Math - Algebra Worksheet",
    id: "HW001",
    class: "Class 10A",
    dueDate: "2025-08-10",
    link: "/homework/1"
  },
  {
    _id: "2",
    title: "Science - Physics Lab Report",
    id: "HW002",
    class: "Class 10A",
    dueDate: "2025-08-12",
    link: "/homework/2"
  },
  {
    _id: "3",
    title: "English - Essay on Climate Change",
    id: "HW003",
    class: "Class 9B",
    dueDate: "2025-08-15",
    link: "/homework/3"
  },
  {
    _id: "4",
    title: "Computer - HTML Project",
    id: "HW004",
    class: "Class 10A",
    dueDate: "2025-08-11",
    link: "/homework/4"
  },
  {
    _id: "5",
    title: "History - Independence Movement",
    id: "HW005",
    class: "Class 9B",
    dueDate: "2025-08-13",
    link: "/homework/5"
  }
];


    const { staffClasses, getClassesByStaff } = useStaffStore();
    const { authUser } = useAuthStore();
    const { homeworks, getHomeworks } = useHomeworkStore();

    const [selectedClass, setSelectedClass] = useState("");

    useEffect(() => {
        if (authUser?._id) {
            getClassesByStaff(authUser._id);
        }
    }, [authUser]);

    useEffect(() => {
        if (staffClasses.length > 0) {
            setSelectedClass(staffClasses[0]);
        }
    }, [staffClasses]);

    useEffect(() => {
        if (authUser?._id && selectedClass) {
            getHomeworks(authUser._id, selectedClass);
        }
    }, [authUser, selectedClass]);

  return (
    <div className="">
        <div className="py-1">
          <div className="max-w-[960px] mx-auto">
            <div className="flex flex-wrap justify-between gap-3 p-4">
              <div className="min-w-72 flex flex-col gap-3">
                <p className="text-[32px] font-bold leading-tight ">
                  Task Management
                </p>
                <p className="text-sm ">
                  Track and manage assignments for your students.
                </p>
              </div>
            </div>

            <h3 className="text-lg font-bold  px-4">Filters</h3>
            <div className="w-full flex flex-wrap justify-between gap-4 px-4 py-3 pb-6">
              <label className="flex flex-col min-w-40">
                <select
                    className="select select-bordered w-full md:w-60"
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    >
                    {staffClasses.map((studentClass) => (
                        <option key={studentClass} value={studentClass}>
                        {studentClass}
                        </option>
                    ))}
                </select>
              </label>
              <Link to={"add-homework"} className="btn btn-neutral">Create Homework</Link>
            </div>

            <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead className="bg-base-200">
            <tr>
              <th>Title</th>
              <th>Due Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {homeworks.map((hw) => (
  <tr key={hw._id}>
    <td>{hw.title}</td>
    <td>{hw.dueDate}</td>
    <td>
      <Link to={hw._id} className="btn btn-link text-blue-500 no-underline">View</Link>
    </td>
  </tr>
))}

          </tbody>
        </table>
      </div>
          </div>
        </div>
      </div>
  );
};

export default ManageHomework;
