import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export const useClassStore = create((set,get) => ({
    selectedClass:"10",
    setSelectedClass: (newClass) =>{set({ selectedClass: newClass })},
    classStudents:[],
    classStaffs:[],
    selectedAnnouncement:null,
    announcements:[],
    isLoading:false,

    getAllClassMembers: async (selectedClass) => {
        set({isLoading:true});
        try {
            const res = await axiosInstance.get(`/admin/getClass/${selectedClass}`)
            set({classStudents:res.data.students});
            set({classStaffs:res.data.staffs})
        } catch (error) {
            toast.error(error.response.data.message);
        } finally {
            set({isLoading:false});
        }
    },

    removeStaffFromClass: async (staffId,selectedClass) => {
        try {
            const res = await axiosInstance.put(`/admin/removeClassStaff/${staffId}`,selectedClass);
            set((state) => ({
                classStaffs:state.classStaffs.filter((staff) => staff._id!=staffId)
            }));
            toast.success(res.data.message);
        } catch (error) {
            toast.error(error.response.data.message)
        }
    },

    createAnnouncement : async (data) => {
        try {
            const res = await axiosInstance.post("/admin/createAnnouncement",data);
            set((state) => ({announcements:[...state.announcements,res.data.announcement]}))
            toast.success("Announcement Created Successfully")
        } catch (error) {
            toast.error(error.response.data.message)
        }
    },

    getAllAnnouncement : async () => {
        set({isLoading:true});
        try {
            const res = await axiosInstance.get("/admin/getAllAnnouncements");
            set({announcements:res.data.announcements});
        } catch (error) {
            toast.error(error.response.data.message)
        } finally {
            set({isLoading:false})
        }
    },

    getAnnouncementById : async (msgId) => {
        try {
            const res = await axiosInstance.get(`/admin/getAnnouncementById/${msgId}`);
            set({selectedAnnouncement:res.data.announcement});
        } catch (error) {
            toast.error(error.response.data.message);
        }
    }

}))