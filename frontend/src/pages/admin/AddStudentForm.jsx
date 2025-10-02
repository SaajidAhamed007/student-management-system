import React,{useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudentStore } from '../../store/useStudentStore';

const AddStudentForm = () => {

    const navigate = useNavigate();

    const {addStudent} = useStudentStore();

    const [formData,setFormData] = useState({
      name:"virat",
      email:"virat@2009@gmail.com",
      password:"12345678",
      confirmPassword:"12345678",
      phone:"6385512445",
      DOB:"03/20/1987",
      address:"34,super st,chennai",
      studentClass:"10"
    })

    const HandleSubmit = (e) => {
      e.preventDefault();
      addStudent(formData);
      navigate(-1);
    }

  return (
          <div className="w-full max-w-3xl">
            <div className="mb-4">
              <h1 className="text-4xl font-bold mb-2">Add New Student</h1>
              <p className="text-xs text-base-content">Fill in the details below to register a new student.</p>
            </div>

            <form className="space-y-4" onSubmit={HandleSubmit}>
              <div>
                <h3 className="text-2xl font-bold mb-2">Basic Information</h3>
              </div>

              <div>
                <label className="block">
                  <span className="text-base font-medium ">Full Name</span>
                  <input
                    type="text"
                    value={formData.name}
                    placeholder="Enter the name"
                    className="mt-2 w-full h-10 rounded-xl border border-[#d4dce2] placeholder:text-base-content focus:outline-none p-3"
                    onChange={(e) => {setFormData({...formData,name:e.target.value})}}
                  />
                </label>
              </div>

              <div>
                <label className="block">
                  <span className="text-base font-medium">Class</span>
                  <select
                    className="mt-2 w-full  rounded-xl border bg-base-100 text-base focus:outline-none p-3 "
                    value={formData.studentClass}
                    onChange={(e) => setFormData({ ...formData, studentClass: e.target.value })}
                  >
                    <option value="">Select section</option>
                    <option value="LKG">LKG</option>
                    <option value="UKG">UKG</option>
                    <option value="1">Class 1</option>
                    <option value="2">Class 2</option>
                    <option value="3">Class 3</option>
                    <option value="4">Class 4</option>
                    <option value="5">Class 5</option>
                    <option value="6">Class 6</option>
                    <option value="7">Class 7</option>
                    <option value="8">Class 8</option>
                    <option value="9">Class 9</option>
                    <option value="10">Class 10</option>
                  </select>
                </label>
              </div>

              <div>
                <label className="block">
                  <span className="text-base font-medium ">Email</span>
                  <input
                    type="text"
                    value={formData.email}
                    placeholder="Enter the email"
                    className="mt-2 w-full h-10 rounded-xl border border-[#d4dce2] placeholder:text-base-content focus:outline-none p-3"
                    onChange={(e) => { setFormData({...formData,email:e.target.value })}}
                  />
                </label>
              </div>

              <div>
                <label className="block">
                  <span className="text-base font-medium ">Password</span>
                  <input
                    type="password"
                    value={formData.password}
                    placeholder="Enter the password"
                    className="mt-2 w-full h-10 rounded-xl border border-[#d4dce2] placeholder:text-base-content focus:outline-none p-3"
                    onChange={(e) => { setFormData({...formData,password:e.target.value })}}
                  />
                </label>
              </div>

              <div>
                <label className="block">
                  <span className="text-base font-medium ">Re-type password</span>
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    placeholder="Re-type the password"
                    className="mt-2 w-full h-10 rounded-xl border border-[#d4dce2] placeholder:text-base-content focus:outline-none p-3"
                    onChange={(e) => { setFormData({...formData,confirmPassword:e.target.value })}}
                  />
                </label>
              </div>

              <div>
                <label className="block">
                  <span className="text-base font-medium ">Date of Birth</span>
                  <input
                    type="date"
                    value={formData.DOB}
                    placeholder="Enter the Date"
                    className="mt-2 w-full h-10 rounded-xl border border-[#d4dce2]  text-base placeholder:text-[#5c748a] focus:outline-none p-3"
                    onChange={(e) => {setFormData({...formData,DOB:e.target.value})}}
                  />
                </label>
              </div>

              <div>
                <label className="block">
                  <span className="text-base font-medium ">Phone No</span>
                  <input
                    type="number"
                    value={formData.phone}
                    placeholder="Enter the phone number"
                    className="mt-2 w-full h-10 rounded-xl border border-[#d4dce2] placeholder:text-base-content focus:outline-none p-3"
                    onChange={(e) => { setFormData({...formData,phone:e.target.value })}}
                  />
                </label>
              </div>

              <div>
                <label className="block">
                  <span className="text-base font-medium ">Address</span>
                  <input
                    type="text"
                    value={formData.address}
                    placeholder="Enter the address"
                    className="mt-2 w-full h-14 rounded-xl border border-[#d4dce2] text-base placeholder:text-[#5c748a] focus:outline-none p-4"
                    onChange={(e) => {setFormData({...formData,address:e.target.value})}}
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
                <button type="submit" className="btn rounded-full bg-[#699dcd] text-white font-bold">
                  Add Student
                </button>
                
              </div>
            </form>
          </div>
  );
};

export default AddStudentForm;

/* {[
                { label: 'Full Name', placeholder: "Enter student's full name" },
                { label: 'Class', placeholder: 'Enter class' },
                { label: 'section', placeholder: 'Enter section' },
                { label: 'Contact Email', placeholder: "Enter student's email address" },
                { label: 'Phone Number', placeholder: "Enter student's phone number" },
              ].map(({ label, placeholder }) => 
                 */
