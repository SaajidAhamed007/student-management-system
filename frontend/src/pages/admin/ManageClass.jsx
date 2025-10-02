import React from 'react';
import { useClassStore } from '../../store/useClassStore';
import { useState } from 'react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const ManageClass = () => {
    
    const { selectedClass,setSelectedClass,classStudents,classStaffs,isLoading,getAllClassMembers,removeStaffFromClass } = useClassStore()

    const [showDelete,setShowDelete] = useState(false);

    const HandleClassChange = async (e) => {
        await setSelectedClass(e.target.value);
        getAllClassMembers(e.target.value);
    }

    const HandleStaffDelete = async (staffId) => {
        removeStaffFromClass(staffId,selectedClass);
    }

    useEffect(() => {
        getAllClassMembers(selectedClass);
    },[])

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Class Management</h1>
      <p className="text-sm text-gray-500 mb-6">Manage the full details of class schedules, staff, and students.</p>

      <div className='flex gap-2 justify-start mt-3 mb-7'>
        <div className='flex items-center justify-center'>
            <label>Class:</label>
        </div>
        <select 
           className=" w-lg rounded-xl border bg-base-100 text-base focus:outline-none p-0.5 "
            value={selectedClass}
            onChange={HandleClassChange}
        >
            <option value="LKG">LKG</option>
            <option value="UKG">UKG</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
        </select>
      </div>


      {/* Class Overview */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-2">Class Overview</h2>
        <table className="table table-zebra w-96">
          <tbody>
            <tr>
              <td className="border px-4 py-2 font-semibold ">Class</td>
              <td className="border px-4 py-2">{selectedClass}</td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-semibold">Strength</td>
              <td className="border px-4 py-2">{classStudents.length}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Staff Members */}
      <div className="mb-10">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-semibold">Staff Members</h2>
          <div className='flex gap-2'>
            {!showDelete && (<button onClick={()=>{setShowDelete(true)}} className="btn btn-success btn-outline">Edit</button>)}
          </div>
        </div>

        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Contact</th>
              {showDelete && (<th>Remove</th>)}
            </tr>
          </thead>
          <tbody>
            {classStaffs.map((staff) => (
                <tr key={staff._id}>
                    <td>{staff.name}</td>
                    <td>{staff.subject}</td>
                    <td>{staff.phone}</td>
                    {showDelete && (<td><button className='btn btn-primary btn-outline' onClick={() => {HandleStaffDelete(staff._id)}}>delete</button></td>)}
                </tr>
            ))}
          </tbody>
        </table>

        {showDelete && (
          <div className='flex items-center justify-end mt-2'>
            <button onClick={() => {setShowDelete(false)}} className='btn btn-success btn-outline'>Done</button>
          </div>
        )}

      </div>
      {/* Students */}
      <div className="mb-10">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-semibold">Students</h2>
        </div>
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>Name</th>
              <th>Student ID</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {classStudents.map((student) => (
                <tr key={student._id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.phone}</td>
                </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Class Schedule */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-2">Class Schedule</h2>
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>Time</th>
              <th>Monday</th>
              <th>Tuesday</th>
              <th>Wednesday</th>
              <th>Thursday</th>
              <th>Friday</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>8:00 AM - 9:00 AM</td><td>Math 101</td><td>History 101</td><td>Math 101</td><td>English 101</td><td>Science 101</td></tr>
            <tr><td>9:00 AM - 10:00 AM</td><td>Science 101</td><td>English 101</td><td>History 101</td><td>Math 101</td><td>English 101</td></tr>
            <tr><td>10:00 AM - 11:00 AM</td><td>English 101</td><td>Math 101</td><td>Science 101</td><td>History 101</td><td>Math 101</td></tr>
            <tr><td>11:00 AM - 12:00 PM</td><td>History 101</td><td>Science 101</td><td>English 101</td><td>Science 101</td><td>History 101</td></tr>
            <tr><td>1:00 PM - 2:00 PM</td><td>Art 101</td><td>Art 101</td><td>Art 101</td><td>Art 101</td><td>Art 101</td></tr>
          </tbody>
        </table>
      </div>

      <div className="flex justify-between">
        <button className="btn btn-info btn-outline">Edit Schedule</button>
        <button className='btn btn-primary btn-outline'>Send Notification</button>
      </div>
    </div>
  );
};

export default ManageClass;
