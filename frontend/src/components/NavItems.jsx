import React from "react";
import { NavLink } from "react-router-dom";

const NavItem = ({ icon, label, to }) => {
  return (
    <NavLink
      to={to}
      className={({isActive})=>`flex items-center gap-3 px-3 py-2 rounded-full cursor-pointer transition-colors 
        ${isActive ? 'bg-base-300' : 'bg-base-100'}`}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </NavLink>
  )
}
export default NavItem;