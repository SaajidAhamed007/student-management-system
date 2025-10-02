import React from 'react'
import { Users, GraduationCap, ClipboardList, Plus, Send } from "lucide-react";

const AdminDashboard = () => {
  return (
    <div className="pl-4 min-h-screen">
      <h1 className="text-3xl font-semibold mb-1">Dashboard</h1>
      <p className="text-gray-400 mb-6">Welcome back, Ms. Harper! Here's a quick overview of your school's activities.</p>
      

      <h2 className="text-xl font-medium mb-3">School Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <OverviewCard title="Total Staff" value="50" change="+5%" />
        <OverviewCard title="Total Students" value="500" change="+10%" />
      </div>

      <h2 className="text-xl font-medium mb-3">Recent Activities</h2>
      <ul className="space-y-4 mb-8">
        <ActivityItem icon={<Users size={20} />} title="New staff member added" time="2 hours ago" />
        <ActivityItem icon={<GraduationCap size={20} />} title="Student enrolled in class" time="Yesterday" />
        <ActivityItem icon={<ClipboardList size={20} />} title="Task assigned to staff" time="3 days ago" />
      </ul>

      <h2 className="text-xl font-medium mb-3">Quick Actions</h2>
      <div className="flex flex-wrap gap-4">
        <button className="flex items-center gap-2 bg-base-300 hover:bg-base-content hover:text-base-100 font-medium px-4 py-2 rounded-full shadow">
          <Plus size={16} /> Add Staff/Students
        </button>
        <button className="flex items-center gap-2 bg-base-300 hover:bg-base-content hover:text-base-100 font-medium px-4 py-2 rounded-full shadow">
          <Send size={16} /> Send Messages/Announcements
        </button>
      </div>
    </div>
  )
}

function OverviewCard({ title, value, change }) {
  return (
    <div className="flex flex-row justify-around items-center border border-gray-700 rounded-lg p-4 bg-base-200 shadow-sm gap-2">
      <div>
        {title==="Total Staff" ? (<Users size={90}></Users>): (<GraduationCap size={90} />)}
      </div>
      <div className='flex flex-col justify-start items-center'>
        <h3 className="text-2xl">{title}</h3>
        <p className="text-2xl font-semibold">{value}</p>
        <p className="text-success text-sm mt-1">{change}</p>
      </div>
    </div>
  );
}

function ActivityItem({ icon, title, time }) {
  return (
    <li className="flex items-start gap-3">
      <div className="mt-1 ">{icon}</div>
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm">{time}</p>
      </div>
    </li>
  );
}


export default AdminDashboard
