export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "student" | "company" | "university";
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyId: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  skills: string[];
  postedAt: string;
}

export interface Application {
  id: string;
  jobId: string;
  studentId: string;
  studentName: string;
  status: "pending" | "shortlisted" | "accepted" | "rejected";
  appliedAt: string;
}

export interface Course {
  id: string;
  name: string;
  universityId: string;
  duration: string;
  students: number;
  skills: string[];
}

export interface StudentProfile {
  userId: string;
  name: string;
  email: string;
  bio: string;
  skills: string[];
  education: string;
  experience: string;
  avatar: string;
  gpa?: number;
  certifications?: string[];
  cvUrl?: string;
  portfolioUrl?: string;
}

export const defaultUsers: User[] = [
  { id: "s1", name: "Alex Johnson", email: "student@test.com", password: "password123", role: "student" },
  { id: "c1", name: "TechCorp Inc", email: "company@test.com", password: "password123", role: "company" },
  { id: "u1", name: "State University", email: "university@test.com", password: "password123", role: "university" },
];

export const defaultJobs: Job[] = [
  { id: "j1", title: "Frontend Developer", company: "TechCorp Inc", companyId: "c1", location: "Remote", type: "Full-time", salary: "$80,000 - $120,000", description: "Build modern web applications using React and TypeScript.", skills: ["React", "TypeScript", "CSS"], postedAt: "2025-04-01" },
  { id: "j2", title: "Data Scientist", company: "TechCorp Inc", companyId: "c1", location: "New York", type: "Full-time", salary: "$100,000 - $140,000", description: "Analyze large datasets and build ML models.", skills: ["Python", "Machine Learning", "SQL"], postedAt: "2025-04-02" },
  { id: "j3", title: "UX Designer", company: "TechCorp Inc", companyId: "c1", location: "San Francisco", type: "Contract", salary: "$70,000 - $100,000", description: "Design intuitive user experiences for web and mobile.", skills: ["Figma", "User Research", "Prototyping"], postedAt: "2025-04-03" },
  { id: "j4", title: "Backend Engineer", company: "TechCorp Inc", companyId: "c1", location: "Remote", type: "Full-time", salary: "$90,000 - $130,000", description: "Build scalable APIs and services.", skills: ["Node.js", "MongoDB", "AWS"], postedAt: "2025-04-04" },
];

export const defaultApplications: Application[] = [];

export const defaultCourses: Course[] = [
  { id: "cr1", name: "Computer Science", universityId: "u1", duration: "4 years", students: 320, skills: ["Programming", "Algorithms", "Data Structures"] },
  { id: "cr2", name: "Data Analytics", universityId: "u1", duration: "2 years", students: 150, skills: ["Statistics", "Python", "SQL"] },
];

export const defaultStudentProfiles: StudentProfile[] = [
  { userId: "s1", name: "Alex Johnson", email: "student@test.com", bio: "Passionate computer science student looking for opportunities in web development.", skills: ["React", "JavaScript", "Python", "SQL"], education: "BSc Computer Science - State University", experience: "Intern at StartupXYZ (6 months)", avatar: "" },
];

export const defaultPartners: string[] = [];

export const chatbotResponses: Record<string, string> = {
  "what skills should i learn": "Based on current market trends, I recommend learning: React, TypeScript, Python, and cloud technologies (AWS/GCP). Data science and AI/ML skills are also highly in demand!",
  "suggest jobs": "Here are trending roles: 1) Frontend Developer (React/TypeScript), 2) Data Scientist (Python/ML), 3) Cloud Engineer (AWS), 4) UX Designer. Check the Jobs section for current openings!",
  "help me hire": "To find the best candidates: 1) Post detailed job descriptions with required skills, 2) Use our Search Candidates feature to filter by skills, 3) Review applications promptly, 4) Use the Shortlist feature to track top candidates.",
  "how to apply": "To apply for jobs: 1) Go to your Student Dashboard, 2) Click 'View Jobs' to browse available positions, 3) Click 'Apply' on any job that interests you, 4) Track your applications in the 'My Applications' section.",
  "tell me about the platform": "SkillBridge AI connects Students, Higher Education Institutions, and Companies. Students can find jobs and get skill analysis, Companies can post jobs and search candidates, and Institutions can manage courses and analyze skill gaps.",
  default: "I'm here to help! You can ask me about:\n• What skills to learn\n• Job suggestions\n• How to apply for jobs\n• How to hire candidates\n• About this platform",
};
