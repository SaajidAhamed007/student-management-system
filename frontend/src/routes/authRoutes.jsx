import React from 'react'
import { Routes,Route,Navigate } from 'react-router-dom'

import VerifyEmail from '../pages/auth/VerifyEmail';
import Login from '../pages/auth/Login';
import { useAuthStore } from '../store/useAuthStore';

const AuthRoutes = () => {

  const {authUser,userRole} = useAuthStore();
  return (
    <Routes>
      <Route path="verifyEmail" element={<VerifyEmail />} />
      <Route path="login" element={
        authUser ? (
          userRole === 'admin' ? <Navigate to="/admin/dashboard" /> :
          userRole === 'staff' ? <Navigate to="/staff/dashboard" /> :
          userRole === 'student' ? <Navigate to="/student/dashboard" /> :
          <Navigate to="/" />
        ) : (
          <Login />
        )
      } />
    </Routes>
  );
};

export default AuthRoutes;
