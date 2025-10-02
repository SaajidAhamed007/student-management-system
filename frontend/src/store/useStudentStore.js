import { create } from 'zustand';
import {axiosInstance} from '../lib/axios';
import toast from 'react-hot-toast';
import { useAuthStore } from './useAuthStore';

export const useStudentStore = create((set) => ({
  students: [],
  student:null,
  isLoading: false,

  fetchStudents: async (data) => {
    set({ isLoading: true});
    try {
      const res = await axiosInstance.get(`/admin/get-students/${data}`);
      set({ students: res.data });
    } catch (error) {
      toast.error(error.response.data.message)
    } finally {
      set({ isLoading: false });
    }
  },

  getStudentById: async (studentId,userRole) => {
    set({ isLoading: true});
    try {
      const res = await axiosInstance.get(`/${userRole}/getStudentById/${studentId}`);
      set({ student: res.data });
    } catch (error) {
      toast.error(error.response.data.message)
    } finally {
      set({ isLoading: false });
    }
  },

  addStudent: async (data) => {
    set({isLoading:true})
    try {
      const res = await axiosInstance.post("/admin/add-student",data);
      set((state) => ({students:[...state.students,res.data.student]}));
      toast.success("student added successfully");
    } catch (error) {
      toast.error(error.response.data.message)
    } finally {
      set({isLoading:false})
    }
  },

  getStudentsByClass: async (selectedClass) => {
    set({isLoading:true})
    try {
      console.log(selectedClass)
      const res = await axiosInstance.post(`/staff/getStudents`,{selectedClass})
      set({students:res.data})
      console.log(res.data)
    } catch (error) {
      
    } finally {
      set({isLoading:false})
    }
  }
}));

