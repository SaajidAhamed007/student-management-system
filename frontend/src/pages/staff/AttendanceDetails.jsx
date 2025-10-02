import React, { useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CustomNavbar = ({ nextMonth, previousMonth, goToMonth }) => {
  const month = nextMonth
    ? new Date(nextMonth.getFullYear(), nextMonth.getMonth() - 1)
    : new Date();
  const label = month.toLocaleString('default', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="flex items-center justify-between px-2 py-1">
      <button onClick={() => goToMonth(previousMonth)} disabled={!previousMonth}>
        <ChevronLeft size={20} />
      </button>
      <span className="font-bold text-base-content">{label}</span>
      <button onClick={() => goToMonth(nextMonth)} disabled={!nextMonth}>
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

const AttendanceDetails = () => {

    const [date,setDate] = useState(new Date())
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Attendance</h1>
      <p className="text-sm text-gray-500 mb-6">The attendance recording system</p>

      {/* Class Selection */}
      <div className="flex gap-2 justify-start mb-7 mt-3">
        <label className="flex items-center">Class:</label>
        <select
          className=" w-lg rounded-xl border bg-base-100 text-base focus:outline-none p-0.5 "
          value="hello"
        >
          <option value="hello">Class A</option>
          <option value="world">Class B</option>
        </select>
      </div>

      {/* Calendar */}
      <DayPicker
        className="max-w-md h-5"
        mode="single"
        selected={date}
        components={{ Navbar: CustomNavbar }}
        onSelect={(e) => {setDate(e);console.log(e)}}
      />
    </div>
  );
};

export default AttendanceDetails;
