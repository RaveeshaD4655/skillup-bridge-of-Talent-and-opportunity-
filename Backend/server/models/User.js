import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { 
    type: String, 
    enum: ['STUDENT', 'UNIVERSITY', 'COMPANY', 'GOVERNMENT'], 
    default: 'STUDENT' 
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('User', userSchema);
