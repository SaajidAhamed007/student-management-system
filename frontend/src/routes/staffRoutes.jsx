import React from 'react'
import { Route,Routes } from 'react-router-dom'

import StaffDashboard from '../pages/staff/StaffDashboard'
import AssignHomework from '../pages/staff/AssignHomework'
import AttendanceDetails from '../pages/staff/AttendanceDetails'
import Managestudent from '../pages/staff/ManageStudent'
import StudentDetails from '../pages/staff/StudentDetails'
import ManageHomework from '../pages/staff/ManageHomework'
import HomeworkDetails from '../pages/staff/Homeworkdetails'
import CompletedList from '../pages/staff/CompletedList'

const StaffRoutes = () => {
  return (
    <>
      <Routes>
        <Route path='dashboard' element={<AttendanceDetails />}></Route>
        <Route path='manage-students' element={<Managestudent />}></Route>
        <Route path='homework' element={<ManageHomework />}></Route>
        <Route path='homework/:homeworkId' element={<HomeworkDetails />}></Route>
        <Route path='manage-students/:studentId' element={<StudentDetails />}></Route>
        <Route path='homework/:homeworkId/completed-list' element={<CompletedList />}></Route>
        <Route path='homework/add-homework' element={<AssignHomework />}></Route>
      </Routes>
    </>
  )
}

export default StaffRoutes
