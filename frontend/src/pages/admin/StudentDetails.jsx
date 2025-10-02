import React from "react";
import { useLocation,useNavigate } from "react-router-dom";
import { useStudentStore } from "../../store/useStudentStore";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useAuthStore } from "../../store/useAuthStore";


const StudentDetails = () => {

    const navigate = useNavigate();

    const { studentId } = useParams();
    const { userRole } = useAuthStore();
    const { student,isLoading,getStudentById } = useStudentStore();

    useEffect(() => {
      getStudentById(studentId,userRole);
    }, []);

    if(isLoading) return (<div>Loading</div>)

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">Student Details</h1>
      <p className="text-sm text-blue-600 mb-6">{student?.name}</p>

      <div className="space-y-6">
        {/* Basic Information */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Basic Information</h2>
          <div className="divide-y">
            <DetailRow label="Full Name" value={student?.name} />
            <DetailRow label="Student ID" value={student?.id} />
            <DetailRow label="Class" value={student?.class} />
            <DetailRow label="Contact Email" value={student?.email} />
          </div>
        </div>

        {/* Additional Information */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Additional Information</h2>
          <div className="divide-y">
            <DetailRow label="Date of Birth" value={student?.DOB} />
            <DetailRow label="Address" value={student?.address} />
            <DetailRow label="Emergency Contact" value={student?.emergencyContact} />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-2 pt-4">
          <button onClick={()=> navigate(-1)} className="btn btn-neutral">Back</button>
          <button className="btn btn-primary">Edit Record</button>
          <button className="btn btn-neutral">Send Message</button>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="py-2 grid grid-cols-3 gap-4">
      <dt className="text-sm font-medium text-gray-500">{label}</dt>
      <dd className="col-span-2 text-sm">{value}</dd>
    </div>
  );
}

export default StudentDetails