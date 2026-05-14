import mongoose from 'mongoose';

const wellbeingLogSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  reflectionText: { type: String, required: true },
  sentiment: { 
    type: String, 
    enum: ['Healthy', 'At Risk', 'Stressed'],
    default: 'Healthy'
  },
  aiConfidenceScore: { type: Number },
  recommendations: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('WellbeingLog', wellbeingLogSchema);
