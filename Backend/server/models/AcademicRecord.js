import mongoose from 'mongoose';

const academicRecordSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  gpa: { type: Number, required: true },
  certifications: [{ type: String }],
  softSkills: [{ type: String }],
  hardSkills: [{ type: String }],
  lastUpdated: { type: Date, default: Date.now }
});

export default mongoose.model('AcademicRecord', academicRecordSchema);
