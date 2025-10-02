import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export const useHomeworkStore = create((set,get) => ({
    isLoading:false,
    homeworks:[],
    homework:null,

    createHomework: async (data) => {
        try {
            const res = await axiosInstance.post("/staff/create-homework",data);
            console.log(res.data.homework);
            set((state) => ({homeworks:[...state.homeworks,res.data.homework]}))
            toast.success("Homework added successfully")
        } catch (error) {
            toast.error("Internal server error")
        }
    },

    getHomeworks: async (staffId,selectedClass) => {
        try {
            console.log(selectedClass)
            const res = await axiosInstance.get('/staff/get-homeworks', {
                params: {
                    staffId,
                    selectedClass
                }
            });
            set({ homeworks: res.data.homeworks });
        } catch (error) {
            toast.error("Internal server error")
        }
    },

    getHomeworkById: async (homeworkId) => {
        set({isLoading:true});
        try {
            const res = await axiosInstance.get(`/staff/get-homework/${homeworkId}`);
            console.log(res.data)
            set({homework:res.data.homework});
        } catch (error) {
            toast.error("internal server error")
        } finally {
            set({isLoading:false});
        }
    }
}));