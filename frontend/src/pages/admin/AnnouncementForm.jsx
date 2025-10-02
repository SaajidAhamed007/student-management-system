import React, { useState } from "react";
import { useClassStore } from "../../store/useClassStore";
import toast from "react-hot-toast";
import { Navigate, useNavigate } from "react-router-dom";

const AnnouncementForm = () => {

  const navigate = useNavigate()

  const { createAnnouncement } = useClassStore()

  const [formData,setFormData] = useState({
    recipient:"",
    title:"",
    message:"",
    file:null
  })

  const handleFileChange = (e) => {
    setFormData({...formData,file:e.target.files[0]});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.recipient.trim() || !formData.title.trim() || !formData.message ){
      return toast.error("All fields are required")
    }
    createAnnouncement(formData)
    navigate(-1);
  };

  return (
    <div className="max-w-md mx-auto bg-base-100 p-6 rounded-xl shadow-md">
      <h1 className="text-2xl text-center font-bold mb-6">New Announcement</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Recipient Dropdown */}
        <div>
          <label className="label">
            <span className="label-text">Recipient</span>
          </label>
          <select
            className="select select-bordered w-full"
            value={formData.recipient}
            onChange={(e) => setFormData({...formData,recipient:e.target.value})}
          >
            <option value="">Select recipient</option>
            <option value="all">All</option>
            <option value="all_staff">Staff Only</option>
          </select>
        </div>

        {/* Subject */}
        <div>
          <label className="label">
            <span className="label-text">Title</span>
          </label>
          <input
            type="text"
            className="input input-bordered w-full"
            placeholder="Enter subject"
            value={formData.title}
            onChange={(e) => setFormData({...formData,title:e.target.value})}
          />
        </div>

        {/* Message */}
        <div>
          <label className="label">
            <span className="label-text">Message</span>
          </label>
          <textarea
            className="textarea textarea-bordered w-full"
            rows="4"
            placeholder="Compose your message here..."
            value={formData.message}
            onChange={(e) => setFormData({...formData,message:e.target.value})}
          ></textarea>
        </div>

        {/* File Upload */}
        <div>
          <label className="btn btn-sm btn-neutral">
            Attach File
            <input type="file" className="hidden" onChange={handleFileChange} />
          </label>
          {formData.file && <span className="text-sm ml-2">{formData.file.name}</span>}
        </div>

        {/* Submit */}
        <div className="text-right">
          <button type="submit" className="btn btn-primary">
            Send
          </button>
        </div>
      </form>
    </div>
  );
};

export default AnnouncementForm;

