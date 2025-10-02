// models/Attendance.js
const mongoose = require('mongoose');

const dailyAttendanceSchema = new mongoose.Schema({
  date: { type: String, required: true },
  status: {
    type: String,
    enum: ['present', 'absent'],
    default: 'present'
  }
}, { _id: false });

const attendanceSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BaseUser',
    required: true,
    unique: true
  },
  records: {
    type: [dailyAttendanceSchema],
    default: []
  },
  updatedAt: {
    type: Date,
    default: () => new Date()
  }
});

attendanceSchema.pre('save', function (next) {
  this.updatedAt = new Date();
  next();
});

const Attendance = mongoose.model('Attendance', attendanceSchema);

export default Attendance
