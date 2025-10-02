import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStaffStore } from '../../store/useStaffStore';

const StaffDetails = () => {
  const navigate = useNavigate();
  const { staffId } = useParams();
  const { staff, isLoading, getStaffById, updateStaffById } = useStaffStore();

  const [isEditing, setIsEditing] = useState(false);
  const [editableClasses, setEditableClasses] = useState('');

  useEffect(() => {
    getStaffById(staffId);
  }, []);

  useEffect(() => {
    if (staff?.classes) {
      setEditableClasses(staff.classes.join(', '));
    }
  }, [staff]);

  const handleSave = async () => {
    const updated = {
      ...staff,
      classes: editableClasses.split(',').map((cls) => cls.trim()),
    };

    await updateStaffById(staffId, updated); // Make sure this exists in your store
    setIsEditing(false);
  };

  if (isLoading) return <div>Loading</div>;

  return (
    <div className='p-6 max-w-3xl mx-auto'>
      <h1 className='text-2xl font-bold mb-2'>Staff Details</h1>
      <p className='text-sm mb-6 text-blue-600'>{staff?.name}</p>

      <div className="space-y-6">
        {/* Basic Information */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Basic Information</h2>
          <div className="divide-y">
            <DetailRow label="Full Name" value={staff?.name} />
            <DetailRow label="Staff ID" value={staff?.id} />
            <DetailRow label="Subject" value={staff?.subject} />
            <DetailRow label="Contact Email" value={staff?.email} />
            {isEditing ? (
              <div className="py-2 grid grid-cols-3 gap-4">
                <dt className="text-sm font-medium text-gray-500">Classes</dt>
                <dd className="col-span-2 text-sm">
                  <input
                    className="input input-bordered w-full"
                    value={editableClasses}
                    onChange={(e) => setEditableClasses(e.target.value)}
                    placeholder="Enter comma-separated classes"
                  />
                </dd>
              </div>
            ) : (
              <DetailRow label="Classes" value={staff?.classes?.toString()} />
            )}
          </div>
        </div>

        {/* Additional Information */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Additional Information</h2>
          <div className="divide-y">
            <DetailRow label="Date of Birth" value={staff?.DOB} />
            <DetailRow label="Address" value={staff?.address} />
            <DetailRow label="Emergency Contact" value={staff?.emergencyContact} />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-2 pt-4">
          <button onClick={() => navigate(-1)} className="btn btn-neutral">Back</button>
          {!isEditing ? (
            <button className="btn btn-primary" onClick={() => setIsEditing(true)}>Edit Record</button>
          ) : (
            <button className="btn btn-success" onClick={handleSave}>Save Changes</button>
          )}
          <button className="btn btn-neutral">Send Message</button>
        </div>
      </div>
    </div>
  );
};

function DetailRow({ label, value }) {
  return (
    <div className="py-2 grid grid-cols-3 gap-4">
      <dt className="text-sm font-medium text-gray-500">{label}</dt>
      <dd className="col-span-2 text-sm">{value}</dd>
    </div>
  );
}

export default StaffDetails;

