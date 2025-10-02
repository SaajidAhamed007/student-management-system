import {create} from 'zustand';
import { axiosInstance } from '../lib/axios';
import toast from "react-hot-toast"

export const useAuthStore = create((set,get) => ({
    authUser:null,
    isLoggingIn:false,
    isCheckingAuth:true,
    userRole:null,

    checkAuth: async () => {
        set({isCheckingAuth:true});
        try {
            const res = await axiosInstance.get("/auth/check");
            set({authUser:res.data,userRole:res.data.role});
        } catch (error) {
            set({authUser:null});
            console.log(error)
        } finally {
            set({isCheckingAuth:false})
        }
    },

    login: async (data) => {
        set({isLoggingIn:true});
        try {
            const res = await axiosInstance.post("/auth/login",data);
            set({authUser:res.data.user,userRole:res.data.user.role});
            toast.success("Logged in successfully")
        } catch (error) {
            toast.error(error.response.data.message)
        } finally {
            set({isLoggingIn:false})
        }
    },
    logout: async () => {
        try {
            await axiosInstance.post("/auth/logout");
            set({authUser:null});
            toast.success("Logged out successfully")
        } catch (error) {
            toast.error("Logout Failed")
        }
    }
}))

