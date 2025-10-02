import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStaffStore } from '../../store/useStaffStore';

const AddStaffForm = () => {

  {[
          { label: 'Full Name', placeholder: "Enter staff's full name" },
          { label: 'Staff ID', placeholder: 'Enter unique staff ID' },
          { label: 'Designation', placeholder: 'Enter staff role/position' },
          { label: 'Department', placeholder: 'Enter department name' },
          { label: 'Contact Email', placeholder: "Enter staff's email address" },
          { label: 'Phone Number', placeholder: "Enter staff's phone number" },
  ]}
  const navigate = useNavigate();

  const {addStaff} = useStaffStore();

  const [formData,setFormData] = useState({
    name:"",
    email:"",
    password:"",
    confirmPassword:"",
    subject:"",
    DOB:"",
    phone:"",
    address:""
  })

  const HandleSubmit = (e) => {
    e.preventDefault();
    addStaff(formData);
    navigate(-1);
  }

  return (
    <div className="w-full max-w-3xl">
      <div className="mb-4">
        <h1 className="text-4xl font-bold mb-2">Add New Staff</h1>
        <p className="text-xs text-base-content">Fill in the details below to register a new staff member.</p>
      </div>

      <form className="space-y-4" onSubmit={HandleSubmit}>
        <div>
          <h3 className="text-2xl font-bold">Basic Information</h3>
        </div>

          <div>
            <label className="block">
              <span className="text-base font-medium">FullName</span>
              <input
                type="text"
                value={formData.name}
                placeholder="Enter staff's full name"
                onChange={(e) => {
                  setFormData({...formData,name:e.target.value})
                }}
                className="mt-2 w-full h-10 rounded-xl border border-[#d4dce2] text-base placeholder:text-[#5c748a] focus:outline-none p-3"
              />
            </label>
          </div>

          <div>
            <label className="block">
              <span className="text-base font-medium">Email</span>
              <input
                type="email"
                value={formData.email}
                placeholder="Enter staff's email"
                onChange={(e) => {
                  setFormData({...formData,email:e.target.value})
                }}
                className="mt-2 w-full h-10 rounded-xl border border-[#d4dce2] text-base placeholder:text-[#5c748a] focus:outline-none p-3"
              />
            </label>
          </div>

          <div>
            <label className="block">
              <span className="text-base font-medium">Password</span>
              <input
                type="password"
                value={formData.password}
                placeholder="Enter staff's password"
                onChange={(e) => {
                  setFormData({...formData,password:e.target.value})
                }}
                className="mt-2 w-full h-10 rounded-xl border border-[#d4dce2] text-base placeholder:text-[#5c748a] focus:outline-none p-3"
              />
            </label>
          </div>

          <div>
            <label className="block">
              <span className="text-base font-medium">Re-type Password</span>
              <input
                type="password"
                value={formData.confirmPassword}
                placeholder="Re-type the password"
                onChange={(e) => {
                  setFormData({...formData,confirmPassword:e.target.value})
                }}
                className="mt-2 w-full h-10 rounded-xl border border-[#d4dce2] text-base placeholder:text-[#5c748a] focus:outline-none p-3"
              />
            </label>
          </div>

          

        <div>
          <h3 className="mt-10 text-2xl font-bold">Additional Information</h3>
        </div>

        <div>
            <label className="block">
            <span className="text-base font-medium">Subject</span>
            <select
              type="text"
              value={formData.subject}
              placeholder="Enter staff's subject"
              onChange={(e) => {
                setFormData({...formData,subject:e.target.value})
              }}
              className="mt-2 w-full h-10 rounded-xl border border-[#d4dce2] bg-base-100 text-base focus:outline-none pl-2 pr-2"
            >
              <option value="Tamil">Tamil</option>
              <option value="English">English</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Science">Science</option>
              <option value="Social Science">Social Science</option>
            </select>
          </label>
        </div>

        <div>
            <label className="block">
            <span className="text-base font-medium">Date of Birth</span>
            <input
              type="date"
              value={formData.DOB}
              placeholder="Enter staff's Date of birth"
              onChange={(e) => {
                setFormData({...formData,DOB:e.target.value})
              }}
              className="mt-2 w-full h-10 rounded-xl border border-[#d4dce2] text-base placeholder:text-[#5c748a] focus:outline-none p-3"
            />
          </label>
        </div>

        <div>
            <label className="block">
            <span className="text-base font-medium">Phone</span>
            <input
              type="text"
              value={formData.phone}
              placeholder="Enter staff's Phone No"
              onChange={(e) => {
                setFormData({...formData,phone:e.target.value})
              }}
              className="mt-2 w-full h-10 rounded-xl border border-[#d4dce2] text-base placeholder:text-[#5c748a] focus:outline-none p-3"
            />
          </label>
        </div>

        <div>
            <label className="block">
            <span className="text-base font-medium">Address</span>
            <input
              type="text"
              value={formData.address}
              placeholder="Enter staff's email"
              onChange={(e) => {
                setFormData({...formData,address:e.target.value})
              }}
              className="mt-2 w-full h-10 rounded-xl border border-[#d4dce2] text-base placeholder:text-[#5c748a] focus:outline-none p-3"
            />
          </label>
        </div>

        <div className="flex justify-between px-1 pt-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn rounded-full bg-gray-300 text-black font-semibold hover:bg-gray-400"
          >
            Back
          </button>
          <button
            type="submit"
            className="btn rounded-full bg-[#699dcd] text-white font-bold hover:bg-[#578bb7]"
          >
            Add Staff
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddStaffForm;
