import React from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { Link } from 'react-router-dom';

const Navbar = () => {

  const {userRole,authUser,logout} = useAuthStore();

  const HandleLogout = async () => {
    logout();
  }
  return (
      <div className="z-10 navbar bg-base-100 shadow-sm ">
        <div className="flex-1 justify-evenly">
          <a className="btn btn-ghost text-xl">Al-islam</a>
        </div>
        <div className="pr-4">
          <div className='dropdown dropdown-end'>
            <div tabIndex={0} role='button' className='flex gap-3 items-center cursor-pointer'>
              <div className='w-10 h-10 rounded-full border overflow-hidden'>
                <img className='w-full h-full object-cover' src='https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp' ></img>
              </div>

              {userRole === "admin" && (
                <div className='flex flex-col items-start justify-center'>
                  <h1 className='text-lg'>{authUser.name}</h1>
                  <p className='text-xs'>admin</p>
                </div>
              )}  

              {userRole === "staff" && (
                <div className='flex flex-col items-start justify-center'>
                  <h1 className='text-lg'>{authUser.name}</h1>
                  <p className='text-sm'>staff</p>
                </div>
              )}

              {userRole === "student" && (
                <div className='flex flex-col items-start justify-center'>
                  <h1 className='text-lg'>Name</h1>
                  <p className='text-sm'>student</p>
                </div>
              )} 
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow-lg bg-base-100 rounded-box w-full gap-2">
              <li><button>Profile</button></li>
              <li><button onClick={HandleLogout}>Logout</button></li>
            </ul>
          </div>
        </div>
      </div>
  )
}

export default Navbar
