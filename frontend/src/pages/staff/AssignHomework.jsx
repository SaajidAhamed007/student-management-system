import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import { useAuthStore } from "../../store/useAuthStore";
import { useStaffStore } from "../../store/useStaffStore";
import { useHomeworkStore } from "../../store/useHomeworkStore";

const AssignHomework = () => {
  const navigate = useNavigate();

  const { staffClasses, getClassesByStaff } = useStaffStore();
  const { authUser } = useAuthStore();
  const { createHomework } = useHomeworkStore();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    studentClass: staffClasses[0] || "",
    dueDate: "",
    subject: authUser?.subject,
    staff: authUser?._id,
  });

  useEffect(() => {
    getClassesByStaff(authUser._id);
  }, [authUser._id, getClassesByStaff]);


  const validateForm = () => {
    if (!formData.title.trim() || !formData.description.trim() || !formData.dueDate.trim() || !formData.studentClass.trim() || !formData.subject.trim() || !formData.studentClass.trim()) {
      toast.error("Please fill in all fields.");
      return false;
    }

    const dueDate = new Date(formData.dueDate);
    if (dueDate <= new Date()) {
      toast.error("Due date must be in the future.");
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    createHomework(formData);
    navigate(-1);
  };

  return (
    <div className="w-full max-w-3xl px-4 py-6">
      <div className="mb-4">
        <h1 className="text-3xl font-bold mb-2">Create Homework</h1>
        <p className="text-sm text-gray-600">Fill in the details below to assign homework.</p>
      </div>

      {staffClasses.length === 0 ? (
        <p className="text-red-600 text-sm mb-4">No classes assigned to you. Contact admin.</p>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-base font-medium mb-1">Title</label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Enter homework title"
            className="w-full h-10 px-3 rounded-xl border border-gray-300 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-base font-medium mb-1">Description</label>
          <textarea
            required
            rows={4}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Enter homework description"
            className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none"
          ></textarea>
        </div>

        <div>
          <label className="block text-base font-medium mb-1">Class</label>
          <select
            required
            value={formData.studentClass}
            onChange={(e) => setFormData({ ...formData, studentClass: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none"
          >
            {staffClasses.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-base font-medium mb-1">Due Date</label>
          <input
            type="date"
            required
            value={formData.dueDate}
            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
            className="w-full h-10 px-3 rounded-xl border border-gray-300 focus:outline-none"
          />
        </div>

        <div className="flex justify-between pt-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn bg-gray-300 text-black px-6 py-2 rounded-full hover:bg-gray-400"
          >
            Back
          </button>

          <button
            type="submit"
            disabled={staffClasses.length === 0}
            className={`btn px-6 py-2 rounded-full text-white font-semibold ${
              staffClasses.length === 0 ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            Create Homework
          </button>
        </div>
      </form>
    </div>
  );
};

export default AssignHomework;


