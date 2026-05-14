import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  universityId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  duration: { type: String, required: true },
  studentsCount: { type: Number, default: 0 },
  skills: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Course', courseSchema);
