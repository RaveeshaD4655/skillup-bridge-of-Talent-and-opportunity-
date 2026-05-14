import mongoose from 'mongoose';

const aiPredictionSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  predictedJobRole: { type: String },
  estimatedStartingSalary: { type: Number },
  confidenceScore: { type: Number, default: 0.75 },
  recommendedSkills: [{ type: String }],
  skillGapPercentage: { type: Number },
  recommendedActions: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('AIPrediction', aiPredictionSchema);
