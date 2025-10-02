import React, { useState } from "react";
import { Link } from "react-router-dom";

const initialSubmissions = [
  { name: "Ethan Harper", grade: "" },
  { name: "Olivia Bennett", grade: "" },
  { name: "Noah Carter", grade: "" },
  { name: "Ava Thompson", grade: "" },
  { name: "Liam Foster", grade: "" },
];

const CompletedList = () => {
  const [submissions, setSubmissions] = useState(initialSubmissions);
  const [editingIndex, setEditingIndex] = useState(null);
  const [tempGrade, setTempGrade] = useState("");

  const handleButtonClick = (idx) => {
    if (editingIndex === idx) {
      // Save
      const updated = [...submissions];
      updated[idx].grade = tempGrade.trim();
      setSubmissions(updated);
      setEditingIndex(null);
    } else {
      // Start editing
      setEditingIndex(idx);
      setTempGrade(submissions[idx].grade || "");
    }
  };

  const handleGradeChange = (e) => {
    setTempGrade(e.target.value);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 flex flex-1 justify-center py-5">
        <div className="flex flex-col max-w-[960px] flex-1">
          <div className="flex flex-wrap justify-between gap-3 p-4">
            <div className="flex min-w-72 flex-col gap-3">
              <p className="text-[32px] font-bold leading-tight">
                Completed Submissions
              </p>
              <p className="text-sm">
                Assignment: Essay on Environmental Sustainability
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead className="bg-base-200">
                <tr>
                  <th>Student Name</th>
                  <th>View</th>
                  <th>Grade</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((student, idx) => (
                  <tr key={idx}>
                    <td>{student.name}</td>
                    <td>
                      <Link className="text-blue-500 no-underline cursor-pointer">
                        View Submission
                      </Link>
                    </td>
                    <td>
                      {editingIndex === idx ? (
                        <input
                          type="text"
                          value={tempGrade}
                          onChange={handleGradeChange}
                          autoFocus
                          className="input input-sm input-bordered w-24"
                          placeholder="e.g., 9/10"
                        />
                      ) : (
                        <span className={student.grade ? "font-medium" : "text-gray-400"}>
                          {student.grade || "-"}
                        </span>
                      )}
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => handleButtonClick(idx)}
                      >
                        {editingIndex === idx
                          ? "Save"
                          : student.grade
                          ? "Edit Grade"
                          : "Add Grade"}
                      </button>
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

export default CompletedList;


