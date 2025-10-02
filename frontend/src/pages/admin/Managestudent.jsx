import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useStudentStore } from "../../store/useStudentStore";
import { Loader } from "lucide-react";

const Managestudent = () => {

  const { students,isLoading,fetchStudents } = useStudentStore();

  const classOptions = ["Class LKG","Class UKG","Class 1","Class 2","Class 3","Class 4","Class 5","Class 6","Class 7","Class 8","Class 9","Class 10"];

  const [query, setQuery] = useState("");
  const [selectedClass,setSelectedClass] = useState("Class 10");


  useEffect( () => {
    fetchStudents(selectedClass.split(" ")[1]);
  },[selectedClass])

  if (isLoading) return (
    <div className="flex items-center justify-center h-screen">
      <Loader className="size-10 animate-spin" />
    </div>
  );

  return (
    <div className="">
      {/* Header and Button */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Students</h1>
        <Link to={"addStudent"} className="btn btn-neutral">Add Student</Link>
      </div>

      {/* Search Input */}
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <input
          type="text"
          placeholder="Search by name, ID, or other criteria"
          className="input input-bordered w-full md:w-1/2"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          className="select select-bordered w-full md:w-48"
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
        >
          {classOptions.map((studentClass) => (
            <option key={studentClass} value={studentClass}>
              {studentClass}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead className="bg-base-200">
            <tr>
              <th>Name</th>
              <th>ID</th>
              <th>Class</th>
              <th>Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td className="text-blue-600">{student.id}</td>
                <td>{student.class}</td>
                <td>{student.email}</td>
                <td>
                  <Link to={student.id} className="btn btn-link text-blue-500 no-underline">View</Link>
                </td>
              </tr>
            ))}
            {students.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center text-gray-400">No matching students found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Managestudent
