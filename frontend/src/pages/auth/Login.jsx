import React, { useState } from 'react';
import {useAuthStore} from '../../store/useAuthStore';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Loader2, } from 'lucide-react';
import { data } from 'react-router-dom';

const Login = () => {

  const [formData,setFormData] = useState({
    email:"",
    password:""
  });

  const [showPassword,setShowPassword] = useState(false);

  const {login,isLoggingIn,userRole} = useAuthStore();

  const validateForm = () => {
    if(!formData.email.trim()) return toast.error("Email required");
    if (!/\S+@\S+\.\S+/.test(formData.email)) return toast.error("Invalid email format");
    if(!formData.password.trim()) return toast.error("Password required");
    if(formData.password.length<6) return toast.error("Password must be atleast 6 characters");
  
    return true;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = validateForm();
    if(success===true) login(formData)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-2">
      <div className="bg-base-100  rounded-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 ">Welcome</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="text"
              value={formData.email}
              placeholder="Enter your email"
              className="mt-1 w-full px-2 border-b  focus:outline-none focus:border-b-2"
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium ">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className={`mt-1 w-full px-2 border-b  focus:outline-none focus:border-b-2`}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="size-5 text-base-content/40" />
                ) : (
                  <Eye className="size-5 text-base-content/40" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full btn bg-base-200 hover:bg-base-content hover:text-base-100 rounded-lg transition"
            disabled={isLoggingIn}
          >
            {isLoggingIn ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  Loading...
                </>
              ) : (
                "Log In"
            )}
          </button>
        </form>

        <p className="mt-4 text-center text-base-content text-md">
          Don't have an account? <span className="cursor-pointer hover:underline">Sign up</span>
        </p>
      </div>
    </div>
  );
};

export default Login;

