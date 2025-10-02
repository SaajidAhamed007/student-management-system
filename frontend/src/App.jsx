import { Route,Routes,Navigate } from 'react-router-dom'; 
import AuthRoutes from './routes/authRoutes';
import AdminRoutes from './routes/adminRoutes';
import StaffRoutes from './routes/staffRoutes';
import StudentRoutes from './routes/studentRoutes';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';
import { Loader } from 'lucide-react';
import { useAuthStore } from './store/useAuthStore';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import AnnouncementDetails from './pages/admin/AnnouncementDetails';

function App() {
  
  const {authUser,isCheckingAuth,checkAuth,userRole} = useAuthStore();

  useEffect(() => {
    checkAuth();
  },[checkAuth])

  if(isCheckingAuth){
    return (
      <div className='flex items-center justify-center h-screen'>
        <Loader className='size-10 animate-spin' />
      </div>
    )
  } 
  else{
    console.log(authUser)
  return (
    <>
      <div className='flex flex-col h-screen'>
        {authUser  && <Navbar />}
        <div className='flex flex-1 overflow-hidden'>
         { authUser && <Sidebar /> }
          <main className='w-full flex-1 overflow-y-auto p-4'>
            <Routes>
              <Route path='/auth/*' element={<AuthRoutes />} ></Route>

              <Route path='/admin/*' element={authUser && userRole === 'admin' ? <AdminRoutes /> : <Navigate to="/" />} />
              <Route path='/staff/*' element={authUser && userRole === 'staff' ? <StaffRoutes /> : <Navigate to="/" />} />
              {authUser && userRole === 'student' && <Route path='/student/*' element={<StudentRoutes />} />}


              <Route path='/' element={
                isCheckingAuth ? (
                  <Loader className="animate-spin size-8" />
                ) : authUser ? (
                  userRole === 'admin' ? <Navigate to="/admin/dashboard" /> :
                  userRole === 'staff' ? <Navigate to="/staff/dashboard" /> :
                  userRole === 'student' ? <Navigate to="/student/dashboard" /> :
                  <Navigate to="/auth/login" />
                ) : (
                  <Navigate to="/auth/login" />
                )
              } />

              <Route path='*' element={<Navigate to={"/"}/>}></Route>
              <Route path='/hello' element={<AnnouncementDetails></AnnouncementDetails>}></Route>
            </Routes>
          </main>
        </div>
      </div>
      <Toaster></Toaster>
    </>
  );
}
}

export default App;
