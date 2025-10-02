import {
  Home, Users, GraduationCap, ClipboardList, Mail,Megaphone,Presentation
} from 'lucide-react'
import NavItem from './NavItems'
import { useAuthStore } from '../store/useAuthStore'


const Sidebar = () => {

  const { authUser } = useAuthStore();

  return (
    <aside className="menu menu-md w-fit md:w-64 bg-base-100 overflow-y-hidden p-4 flex flex-col gap-3 pt-5 shadow-md">
      {authUser?.role === "admin" && (
        <>
            <NavItem icon={<Home size={20} />} label="Dashboard" to="admin/dashboard" />
            <NavItem icon={<Users size={20} />} label="Staffs" to="admin/manageStaff" />
            <NavItem icon={<Presentation size={20} />} label="Classes" to="admin/manageClass" />
            <NavItem icon={<GraduationCap size={20} />} label="Students" to="admin/manageStudent" />
            <NavItem icon={<Megaphone size={20} />} label="Announcements" to="admin/announcements" />
        </>
      )}

      {authUser.role === "staff" && (
        <>
            <NavItem icon={<Home size={20} />} label="Dashboard" to="/" />
            <NavItem icon={<GraduationCap size={20} />} label="Students" to="staff/manage-students" />
            <NavItem icon={<ClipboardList size={20} />} label="Homework" to="staff/homework" />
            <NavItem icon={<Megaphone size={20} />} label="Announcements" to="/" />
        </>
      )}
    </aside>
  )
}

export default Sidebar

