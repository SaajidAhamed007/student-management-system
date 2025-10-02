import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useClassStore } from "../../store/useClassStore";
import { Loader } from "lucide-react";


const Announcements = () => {
  const [showAll, setShowAll] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const {  announcements,getAllAnnouncement,isLoading } = useClassStore()

    useState(() => {
      getAllAnnouncement()
    },[])

    if (isLoading) return (
        <div className="flex items-center justify-center h-screen">
          <Loader className="size-10 animate-spin" />
        </div>
      );
  return (
    <div >
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Announcement</h1>
        <Link
          to={"new-announcement"}
          className="btn bg-base-300 hover:bg-base-content hover:text-base-100"
        >
          New Announcement
        </Link>
      </div>

      {/* Search */}
      <div className="mb-10">
        <input
          type="text"
          placeholder="Search messages"
          className="input input-bordered w-full"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>


      {/* Sent Messages */}
      <div>
        {(
            announcements.map((msg) => (
              <Link to={`${msg._id}`} key={msg._id}>
                <div
                  
                  className="flex items-center justify-between border-b py-1 mb-4"
                >
                  <div>
                    <p className="font-xl">To: {msg?.recipient}</p>
                    <p className="text-xs">Subject: {msg.title}</p>
                  </div>
                  <div className="text-xs">{msg.time}</div>
                </div>
              </Link>
            ))
        )}
        
      </div>
    </div>
  );
};

export default Announcements;



