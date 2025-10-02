import { create } from 'zustand';
import {axiosInstance} from '../lib/axios';
import toast from "react-hot-toast"

export const useStaffStore = create((set) => ({
  staff:null,
  staffs: [],
  staffClasses:[],
  isLoading: false,

  fetchStaffs: async () => {
    set({ isLoading: true});
    try {
      const res = await axiosInstance.get('/admin/get-staffs');
      console.log(res.data[0].classes.toString());
      set({ staffs: res.data });
    } catch (error) {
      toast.error(error.response.data.message)
    } finally {
      set({ isLoading: false });
    }
  },

  updateStaffById: async (id, updatedData) => {
    try {
      await axiosInstance.put(`/admin/update-staff/${id}`, updatedData);
      set({ staff: updatedData });
      toast.success("Staff updated successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Update failed');
    }
  },

  getStaffById: async (staffId) => {
    set({isLoading:true});
    try {
      const res = await axiosInstance.get(`/admin/getStaffById/${staffId}`);
      set({staff:res.data});
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({isLoading:false});
    }
  },

  addStaff: async (data) => {
    set({ isLoading:true });
    try {
      const res = await axiosInstance.post("/admin/add-staff",data)
      set((state) => ({staffs: [...state.staffs, res.data.staff]}));
      toast.success("Staff Added successfully")
    } catch (error) {
      console.log(error.response.data);
      toast.error(error)
    } finally {
      set({ isLoading:false })
    }
  },

  getClassesByStaff: async (staffId) => {
    try {
      const res = await axiosInstance.post(`/staff/getClassesByStaff`,{staffId:staffId});
      set({staffClasses:res.data.classes})
      set({staffClasses:res.data.classes})
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }
}));
