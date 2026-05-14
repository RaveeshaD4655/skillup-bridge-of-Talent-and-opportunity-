import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  companyName: { type: String, required: true },
  location: { type: String, required: true },
  type: { type: String, required: true },
  salary: { type: String },
  description: { type: String },
  skills: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Job', jobSchema);
