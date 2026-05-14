import AcademicRecord from '../models/AcademicRecord.js';
import WellbeingLog from '../models/WellbeingLog.js';
import AIPrediction from '../models/AIPrediction.js';
import User from '../models/User.js';
import { GoogleGenerativeAI } from '@google/generative-ai';
import mongoose from 'mongoose';

// Career Prediction Engine via Python Microservice
export const analyzeCareer = async (req, res) => {
  try {
    const { studentId, gpa: reqGpa, major: reqMajor, skills: reqSkills } = req.body;
    
    let academicRecord = null;
    if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(studentId)) {
      academicRecord = await AcademicRecord.findOne({ studentId });
    }

    // Use DB data if available, otherwise use request body (Mock Mode)
    const gpa = academicRecord?.gpa || reqGpa || 3.0;
    const major = academicRecord?.major || reqMajor || 'BSc';
    const hardSkills = academicRecord?.hardSkills || reqSkills || ['React', 'Node.js', 'Python'];
    const softSkills = academicRecord?.softSkills || ['Communication', 'Teamwork'];
    
    let predictedJobRole = 'Software Engineer';
    let confidenceScore = 0.80;
    
    // Call Python Microservice (Random Forest)
    try {
      const response = await fetch('http://127.0.0.1:8000/api/predict-career', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gpa: gpa || 0.0,
          degree: major || 'BSc',
          hard_skills: hardSkills.join(', '),
          soft_skills: softSkills.join(', ')
        })
      });
      if (response.ok) {
        const data = await response.json();
        predictedJobRole = data.predictedJobRole;
        confidenceScore = data.confidenceScore / 100;
      } else {
        console.warn("Python ML Service returned an error.");
      }
    } catch (pyError) {
      console.warn("Python ML Service unavailable. Make sure it is running on port 8000. Using fallback.");
    }

    // Dynamic recommendations based on AI prediction
    let estimatedStartingSalary = 75000;
    let recommendedSkills = ['Advanced Problem Solving', 'Communication'];
    if (predictedJobRole.toLowerCase().includes('data') || predictedJobRole.toLowerCase().includes('machine')) {
        estimatedStartingSalary = 95000;
        recommendedSkills = ['Deep Learning', 'Cloud Architecture'];
    } else if (predictedJobRole.toLowerCase().includes('security')) {
        estimatedStartingSalary = 88000;
        recommendedSkills = ['Penetration Testing', 'Cryptography'];
    }

    let prediction = {
      studentId,
      predictedJobRole,
      estimatedStartingSalary,
      confidenceScore,
      recommendedSkills
    };

    if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(studentId)) {
      prediction = await AIPrediction.create(prediction);
    }

    res.json(prediction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Wellbeing Sentiment Engine via Python Microservice
export const analyzeWellbeing = async (req, res) => {
  try {
    const { studentId, reflectionText } = req.body;

    let sentiment = 'Healthy';
    let aiConfidenceScore = 0.85;
    let recommendations = ['Continue maintaining a balanced lifestyle', 'Share your success strategies with peers'];

    // Call Python Microservice (Hugging Face Transformers)
    try {
      const response = await fetch('http://127.0.0.1:8000/api/analyze-sentiment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: reflectionText })
      });
      if (response.ok) {
        const data = await response.json();
        sentiment = data.sentiment;
        aiConfidenceScore = data.aiConfidenceScore / 100;
        
        if (sentiment === 'Stressed / At Risk' || sentiment === 'Needs Monitoring') {
            recommendations = [
                'Consider practicing daily mindfulness exercises', 
                'Schedule a meeting with university counseling services', 
                'Prioritize getting 7-8 hours of sleep',
                'Break your academic tasks into smaller, manageable steps'
            ];
        }
      } else {
        console.warn("Python NLP Service returned an error.");
      }
    } catch (pyError) {
      console.warn("Python ML Service unavailable. Using fallback.");
    }

    let log = {
      studentId,
      reflectionText,
      sentiment,
      aiConfidenceScore,
      recommendations
    };

    if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(studentId)) {
      log = await WellbeingLog.create(log);
    }

    res.json(log);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Skill-Gap Intelligence
export const analyzeSkillGap = async (req, res) => {
  try {
    const { studentId, targetJobRole } = req.body;
    const academicRecord = await AcademicRecord.findOne({ studentId });
    if (!academicRecord) return res.status(404).json({ error: 'Academic record not found' });

    // Mock O*NET Database Target Skills
    const industryStandards = {
      'Data Scientist': ['Python', 'SQL', 'Machine Learning', 'Statistics', 'Data Visualization'],
      'Full Stack Engineer': ['React', 'Node.js', 'MongoDB', 'AWS', 'TypeScript'],
      'Product Manager': ['Agile', 'Jira', 'Analytics', 'Strategy', 'Communication']
    };

    const targetSkills = industryStandards[targetJobRole] || ['Communication', 'Teamwork', 'Problem Solving'];
    const currentSkills = [...academicRecord.hardSkills, ...academicRecord.softSkills];
    
    let matchedSkills = 0;
    let missingSkills = [];
    targetSkills.forEach(skill => {
      // Basic match
      if (currentSkills.some(s => s.toLowerCase() === skill.toLowerCase())) {
        matchedSkills++;
      } else {
        missingSkills.push(skill);
      }
    });

    const skillGapPercentage = Math.round(100 - ((matchedSkills / targetSkills.length) * 100));
    
    // Update AI Prediction
    let prediction = { skillGapPercentage };
    if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(studentId)) {
      prediction = await AIPrediction.findOneAndUpdate(
        { studentId },
        { skillGapPercentage },
        { new: true, upsert: true }
      );
    }

    res.json({ targetJobRole, skillGapPercentage, currentSkills, requiredSkills: targetSkills, missingSkills, prediction });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// AI Chatbot Logic (Custom NLP Model via Python)
export const chatAssistant = async (req, res) => {
  try {
    const { message, studentId } = req.body;
    
    // Call our Custom Python NLP Microservice
    const response = await fetch('http://127.0.0.1:8000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        message, 
        studentId: studentId || null 
      })
    });
    
    if (response.ok) {
      const data = await response.json();
      res.json({ reply: data.reply });
    } else {
      console.warn("Python NLP Service returned an error.");
      res.json({ reply: "I'm currently offline for maintenance. Please ensure the Python ML service is running on port 8000." });
    }

  } catch (error) {
    console.error("Custom AI Chat Error:", error);
    res.status(500).json({ error: "AI Error: " + error.message });
  }
};
