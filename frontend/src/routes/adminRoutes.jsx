import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminDashboard from '../pages/admin/AdminDashboard';
import ManageStaff from '../pages/admin/ManageStaff';
import ManageStudent from '../pages/admin/Managestudent';
import StudentDetails from '../pages/admin/StudentDetails';
import StaffDetails from '../pages/admin/StaffDetails'
import AddStudentForm from '../pages/admin/AddStudentForm';
import AddStaffForm from '../pages/admin/AddStaffForm';
import AnnouncementForm from '../pages/admin/AnnouncementForm';
import Announcements from '../pages/admin/Announcements';
import ManageClass from '../pages/admin/ManageClass';
import AnnouncementDetails from '../pages/admin/AnnouncementDetails';

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="dashboard" element={<AdminDashboard />} />
      <Route path="manageStudent" element={<ManageStudent />} />
      <Route path='manageStudent/:studentId' element={<StudentDetails />} />
      <Route path="manageStaff" element={<ManageStaff />}></Route>
      <Route path='manageStaff/:staffId' element={<StaffDetails />} />
      <Route path='manageStudent/addStudent' element={<AddStudentForm />} />
      <Route path='manageStaff/addStaff' element={<AddStaffForm/>} />
      <Route path='manageClass' element={<ManageClass />} />
      <Route path='announcements' element={<Announcements />} />
      <Route path ='announcements/new-announcement' element={<AnnouncementForm />} />
      <Route path ='announcements/:msgId' element={<AnnouncementDetails />} />
    </Routes>
  )
}

export default AdminRoutes;
