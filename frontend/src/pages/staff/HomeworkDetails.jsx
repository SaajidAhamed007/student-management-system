import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useHomeworkStore } from "../../store/useHomeworkStore";
import { Loader } from "lucide-react";

const HomeworkDetails = () => {


    const navigate = useNavigate()

    const { homeworkId } = useParams();
    const { homework,getHomeworkById,isLoading } = useHomeworkStore();

    useEffect(()=>{
        getHomeworkById(homeworkId);
    },[])

    if(isLoading) {
        return (
          <div className="flex items-center justify-center h-screen">
            <Loader className="size-10 animate-spin"/>
          </div>
        )
    }
    
  return (
    <div
      className="relative group/design-root"
    >
      <div className="layout-container flex h-full grow flex-col">
        <div className="px-5 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            {/* Task Title */}
            <h3 className=" text-2xl font-bold leading-tight tracking-[-0.015em] px-4  pt-4">
              Task Title
            </h3>
            <h1 className=" text-xl leading-tight tracking-[-0.015em] px-4 text-left pb-5 pt-2">
              {homework?.title}
            </h1>

            {/* Description */}
            <h3 className=" text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">
              Description
            </h3>
            <p className=" text-base font-normal leading-normal pb-3 pt-1 px-4">
              {homework?.description}
            </p>

            {/* Button */}
            <div className="flex px-4 mt-4 py-3 gap-5 justify-end">
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#4981b6] text-gray-50 text-sm font-bold leading-normal tracking-[0.015em]">
                <span className="truncate" onClick={() => navigate(-1)}>back</span>
            </button>
              <Link to={"completed-list"}>
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#4981b6] text-gray-50 text-sm font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">View Completed Students</span>
              </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeworkDetails;
