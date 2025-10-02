import React, { useEffect } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { useClassStore } from "../../store/useClassStore";
import { useParams } from "react-router-dom";
import { useStaffStore } from "../../store/useStaffStore";

const AnnouncementDetails = () => {

  const {msgId} = useParams();

  const {authUser} = useAuthStore()
  const {selectedAnnouncement,getAnnouncementById} = useClassStore()

  const handleDownload = () => {
    if (!selectedAnnouncement.file) {
      console.error("No file found");
      return;
    }
    const url = URL.createObjectURL(selectedAnnouncement.file);
    const a = document.createElement("a");
    a.href = url;
    a.download = "document.pdf";
    a.click();
    URL.revokeObjectURL(url);
  };


  useEffect(()=>{
    getAnnouncementById(msgId);
  },[])

  return (
    <div
      className="relative flex min-h-screen flex-col bg-base-300 group/design-root overflow-x-hidden"
      style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}
    >
      <div className="layout-container flex h-full grow flex-col">
        
        <div className="px-5 md:px-20 flex flex-1 justify-center py-5">
          <div className="flex flex-col max-w-[960px] flex-1">

            <div className="text-light text-4xl flex flex-wrap justify-between gap-3">
              <p className="text-light font-bold leading-tight tracking-light  min-w-72 mb-3">
                {selectedAnnouncement?.title}
              </p>
            </div>


            <p className="text-danger text-sm font-normal mb-9 px-1">
              Posted on October 26, 2023, 10:00 AM
            </p>


            <p className="text-light text-base font-normal leading-relaxed pb-1 px-7">

                Dear Students,

              <br />
                {selectedAnnouncement?.message}
              <br />
              <br />
              {authUser.name},
              <br />
              {authUser.role}
            </p>

            <div className="flex mt-3 py-3 justify-start">
              <button className="min-w-[84px] max-w-[480px] h-10 px-4 rounded-full bg-[#eaedf0] text-[#111518] text-sm font-bold" onClick={handleDownload}>
                Download Attachment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementDetails;
