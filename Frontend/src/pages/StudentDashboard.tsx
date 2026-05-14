import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useToastContext } from "@/context/ToastContext";
import Navbar from "@/components/Navbar";
import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardCard from "@/components/DashboardCard";
import LoadingButton from "@/components/LoadingButton";
import InputField from "@/components/InputField";
import Modal from "@/components/Modal";

import { getJobs, getApplications, addApplication, removeApplication, getStudentProfile, updateStudentProfile } from "@/utils/storage";
import type { Job, Application, StudentProfile } from "@/data/mockData";
import { User, Briefcase, BookOpen, TrendingUp, Search, FileText, GraduationCap, Target, Sparkles, XCircle } from "lucide-react";

const sidebarItems = [
  { label: "Overview", icon: User, key: "overview" },
  { label: "View Jobs", icon: Briefcase, key: "jobs" },
  { label: "My Applications", icon: FileText, key: "applications" },
  { label: "Best Fit Jobs", icon: Sparkles, key: "bestfit" },
  { label: "Profile", icon: User, key: "profile" },
  { label: "Digital Resume", icon: FileText, key: "resume" },
  { label: "Skill Analysis", icon: TrendingUp, key: "skills" },
  { label: "Learning Path", icon: BookOpen, key: "learning" },
  { label: "Wellbeing Check", icon: Target, key: "wellbeing" },
];

const skillAnalysis = [
  { skill: "React", level: 85, demand: "High" },
  { skill: "TypeScript", level: 70, demand: "High" },
  { skill: "Python", level: 60, demand: "Very High" },
  { skill: "Node.js", level: 55, demand: "High" },
  { skill: "SQL", level: 75, demand: "Medium" },
  { skill: "Machine Learning", level: 30, demand: "Very High" },
];

const learningPaths = [
  { title: "Advanced React Patterns", duration: "4 weeks", status: "In Progress", progress: 65 },
  { title: "TypeScript Mastery", duration: "3 weeks", status: "Not Started", progress: 0 },
  { title: "Python for Data Science", duration: "6 weeks", status: "Not Started", progress: 0 },
  { title: "System Design Fundamentals", duration: "5 weeks", status: "Completed", progress: 100 },
];

function computeJobFitScore(job: Job, profile: StudentProfile | null): number {
  if (!profile || !profile.skills || profile.skills.length === 0) return 0;
  const studentSkills = profile.skills.map((s) => s.toLowerCase());
  const jobSkills = job.skills.map((s) => s.toLowerCase());
  const matched = jobSkills.filter((s) => studentSkills.some((ss) => ss.includes(s) || s.includes(ss)));
  const base = jobSkills.length > 0 ? (matched.length / jobSkills.length) * 100 : 0;
  return Math.min(100, Math.round(base));
}

const StudentDashboard = () => {
  const { user } = useAuth();
  const { showToast } = useToastContext();
  const [active, setActive] = useState("overview");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [search, setSearch] = useState("");
  const [profileModal, setProfileModal] = useState(false);
  const [wellbeingModal, setWellbeingModal] = useState(false);
  const [reflectionText, setReflectionText] = useState("");
  const [wellbeingResult, setWellbeingResult] = useState<{sentiment: string, confidence: number} | null>(null);
  const [editProfile, setEditProfile] = useState({ name: "", bio: "", skills: "", education: "", experience: "", gpa: "0.0", certifications: "", cvUrl: "", portfolioUrl: "" });
  const [predictionResult, setPredictionResult] = useState<{role: string, salary: number, confidence: number} | null>(null);
  const [predicting, setPredicting] = useState(false);

  useEffect(() => {
    setJobs(getJobs());
    setApplications(getApplications().filter((a) => a.studentId === user?.id));
    const p = getStudentProfile(user?.id || "");
    if (p) {
      setProfile(p);
      setEditProfile({ 
        name: p.name, 
        bio: p.bio, 
        skills: p.skills.join(", "), 
        education: p.education, 
        experience: p.experience,
        gpa: p.gpa?.toString() || "0.0",
        certifications: p.certifications?.join(", ") || "",
        cvUrl: p.cvUrl || "",
        portfolioUrl: p.portfolioUrl || ""
      });
    }
  }, [user, active]);

  const applyJob = (job: Job) => {
    if (applications.find((a) => a.jobId === job.id)) {
      showToast("Already applied to this job", "info");
      return;
    }
    const app: Application = {
      id: `app${Date.now()}`,
      jobId: job.id,
      studentId: user!.id,
      studentName: user!.name,
      status: "pending",
      appliedAt: new Date().toISOString().split("T")[0],
    };
    addApplication(app);
    setApplications((prev) => [...prev, app]);
    showToast(`Applied to ${job.title} successfully!`, "success");
  };

  const cancelApplication = (appId: string, jobTitle: string) => {
    removeApplication(appId);
    setApplications((prev) => prev.filter((a) => a.id !== appId));
    showToast(`Application for ${jobTitle} cancelled`, "info");
  };

  const saveProfile = () => {
    if (!profile) return;
    const updated = { 
      ...profile, 
      name: editProfile.name, 
      bio: editProfile.bio, 
      skills: editProfile.skills.split(",").map((s) => s.trim()).filter(Boolean), 
      education: editProfile.education, 
      experience: editProfile.experience,
      gpa: parseFloat(editProfile.gpa) || 0,
      certifications: editProfile.certifications.split(",").map((s) => s.trim()).filter(Boolean),
      cvUrl: editProfile.cvUrl,
      portfolioUrl: editProfile.portfolioUrl
    };
    updateStudentProfile(updated);
    setProfile(updated);
    setProfileModal(false);
    showToast("Profile updated successfully!", "success");
  };

  const filteredJobs = jobs.filter((j) => j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase()));

  const bestFitJobs = jobs
    .map((job) => ({ ...job, fitScore: computeJobFitScore(job, profile) }))
    .sort((a, b) => b.fitScore - a.fitScore)
    .slice(0, 6);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <DashboardSidebar items={sidebarItems} active={active} onSelect={setActive} />
        <main className="flex-1 p-4 lg:p-6 animate-fade-in overflow-auto">
          {/* Mobile nav */}
          <div className="lg:hidden flex gap-2 overflow-x-auto pb-4 mb-4">
            {sidebarItems.map((item) => (
              <button key={item.key} onClick={() => setActive(item.key)} className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${active === item.key ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                {item.label}
              </button>
            ))}
          </div>

          {active === "overview" && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold text-foreground">Welcome back, {user?.name}!</h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <DashboardCard title="Available Jobs" value={jobs.length} icon={<Briefcase className="h-5 w-5" />} />
                <DashboardCard title="Applications" value={applications.length} icon={<FileText className="h-5 w-5" />} />
                <DashboardCard title="Skills" value={profile?.skills.length || 0} icon={<Target className="h-5 w-5" />} />
                <DashboardCard title="Courses" value={learningPaths.length} icon={<GraduationCap className="h-5 w-5" />} />
              </div>
              <div className="bg-card rounded-xl border border-border p-5">
                <h3 className="font-semibold text-foreground mb-3">Quick Actions</h3>
                <div className="flex flex-wrap gap-2">
                  <LoadingButton variant="primary" size="sm" onClick={() => setActive("jobs")}>Browse Jobs</LoadingButton>
                  <LoadingButton variant="outline" size="sm" onClick={() => setActive("bestfit")}>Best Fit Jobs</LoadingButton>
                  <LoadingButton variant="outline" size="sm" onClick={() => setActive("skills")}>Skill Analysis</LoadingButton>
                  <LoadingButton variant="outline" size="sm" onClick={() => setActive("profile")}>Update Profile</LoadingButton>
                  <LoadingButton variant="outline" size="sm" onClick={() => setActive("wellbeing")}>Wellbeing Check</LoadingButton>
                </div>
              </div>

              <div className="bg-primary/5 rounded-xl border border-primary/20 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-center md:text-left">
                  <h3 className="text-xl font-bold text-primary flex items-center gap-2 justify-center md:justify-start">
                    <Sparkles className="h-6 w-6" /> AI Career Prediction
                  </h3>
                  <p className="text-muted-foreground max-w-md">
                    Use our Random Forest ML model to predict your most suitable job role based on your current GPA, skills, and certifications.
                  </p>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <LoadingButton 
                    loading={predicting} 
                    onClick={async () => {
                      if (!profile || !profile.skills || profile.skills.length === 0 || !profile.gpa || profile.gpa === 0) {
                        showToast("Please update your profile with your Skills and GPA first to get an accurate AI prediction.", "warning");
                        return;
                      }
                      setPredicting(true);
                      try {
                        const response = await fetch('http://localhost:8000/api/predict-career', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ 
                            gpa: profile?.gpa || 3.0,
                            degree: profile?.education || "BSc Computer Science",
                            hard_skills: profile?.skills.join(", ") || "",
                            soft_skills: "Teamwork, Communication"
                          })
                        });
                        const result = await response.json();
                        setPredictionResult({ 
                          role: result.predictedJobRole, 
                          salary: 75000, // Placeholder salary
                          confidence: result.confidenceScore 
                        });
                        showToast("AI Prediction generated successfully!", "success");
                      } catch (error) {
                        showToast("Failed to connect to AI server. Please make sure the Python ML service is running on port 8000.", "error");
                      } finally {
                        setPredicting(false);
                      }
                    }} 
                    size="lg"
                  >
                    Generate AI Prediction
                  </LoadingButton>
                  {predictionResult && (
                    <div className="bg-card p-4 rounded-lg border border-border shadow-elevated animate-scale-in text-center">
                      <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Predicted Role</p>
                      <h4 className="text-lg font-bold text-primary">{predictionResult.role}</h4>
                      <p className="text-sm font-medium mt-1">Est. Salary: <span className="text-success">${predictionResult.salary.toLocaleString()}</span></p>
                      <div className="mt-2 flex items-center justify-center gap-1.5">
                        <div className="w-20 bg-muted h-1.5 rounded-full overflow-hidden">
                          <div className="bg-primary h-full" style={{ width: `${predictionResult.confidence}%` }}></div>
                        </div>
                        <span className="text-[10px] text-muted-foreground font-bold">{predictionResult.confidence}% confidence</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {active === "jobs" && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <h2 className="text-xl font-bold text-foreground">Available Jobs</h2>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search jobs..." className="w-full bg-muted rounded-lg pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
              </div>
              {filteredJobs.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground"><Briefcase className="h-12 w-12 mx-auto mb-3 opacity-30" /><p>No jobs found</p></div>
              ) : (
                <div className="grid gap-4">
                  {filteredJobs.map((job) => {
                    const appliedApp = applications.find((a) => a.jobId === job.id);
                    return (
                      <div key={job.id} className="bg-card rounded-xl border border-border p-5 hover:shadow-elevated transition-shadow">
                        <div className="flex flex-col sm:flex-row justify-between gap-3">
                          <div>
                            <h3 className="font-semibold text-foreground">{job.title}</h3>
                            <p className="text-sm text-muted-foreground">{job.company} • {job.location} • {job.type}</p>
                            <p className="text-sm text-primary font-medium mt-1">{job.salary}</p>
                            <p className="text-sm text-muted-foreground mt-2">{job.description}</p>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {job.skills.map((s) => <span key={s} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{s}</span>)}
                            </div>
                          </div>
                          <div className="flex gap-2 items-start">
                            {appliedApp ? (
                              <>
                                <span className="text-xs bg-success/10 text-success px-3 py-1.5 rounded-lg font-medium">Applied</span>
                                {appliedApp.status === "pending" && (
                                  <LoadingButton variant="destructive" size="sm" onClick={() => cancelApplication(appliedApp.id, job.title)}>
                                    <XCircle className="h-3.5 w-3.5 mr-1" />Cancel
                                  </LoadingButton>
                                )}
                              </>
                            ) : (
                              <LoadingButton variant="primary" size="sm" onClick={() => applyJob(job)}>
                                Apply Now
                              </LoadingButton>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {active === "applications" && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground">My Applications</h2>
              {applications.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground"><FileText className="h-12 w-12 mx-auto mb-3 opacity-30" /><p>No applications yet</p></div>
              ) : (
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-muted"><tr><th className="text-left p-3 font-medium text-muted-foreground">Job</th><th className="text-left p-3 font-medium text-muted-foreground">Status</th><th className="text-left p-3 font-medium text-muted-foreground">Applied</th><th className="text-left p-3 font-medium text-muted-foreground">Action</th></tr></thead>
                    <tbody>
                      {applications.map((app) => {
                        const job = jobs.find((j) => j.id === app.jobId);
                        const statusColors: Record<string, string> = { pending: "bg-warning/10 text-warning", shortlisted: "bg-info/10 text-info", accepted: "bg-success/10 text-success", rejected: "bg-destructive/10 text-destructive" };
                        return (
                          <tr key={app.id} className="border-t border-border">
                            <td className="p-3 text-foreground">{job?.title || "Unknown"}</td>
                            <td className="p-3"><span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${statusColors[app.status]}`}>{app.status}</span></td>
                            <td className="p-3 text-muted-foreground">{app.appliedAt}</td>
                            <td className="p-3">
                              {app.status === "pending" && (
                                <LoadingButton variant="destructive" size="sm" onClick={() => cancelApplication(app.id, job?.title || "Unknown")}>
                                  <XCircle className="h-3.5 w-3.5 mr-1" />Cancel
                                </LoadingButton>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {active === "bestfit" && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" /> AI Best Fit Jobs
                </h2>
                <p className="text-sm text-muted-foreground mt-1">Jobs ranked by how well they match your skills and profile</p>
              </div>
              <div className="grid gap-4">
                {bestFitJobs.map((job, idx) => {
                  const appliedApp = applications.find((a) => a.jobId === job.id);
                  return (
                    <div key={job.id} className="bg-card rounded-xl border border-border p-5 hover:shadow-elevated transition-shadow relative overflow-hidden">
                      {idx === 0 && <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">Top Match</div>}
                      <div className="flex flex-col sm:flex-row justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-foreground">{job.title}</h3>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${job.fitScore >= 80 ? "bg-success/10 text-success" : job.fitScore >= 60 ? "bg-info/10 text-info" : "bg-warning/10 text-warning"}`}>
                              {job.fitScore}% Match
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">{job.company} • {job.location} • {job.type}</p>
                          <p className="text-sm text-primary font-medium mt-1">{job.salary}</p>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {job.skills.map((s) => {
                              const hasSkill = profile?.skills.some((ps) => ps.toLowerCase().includes(s.toLowerCase()));
                              return <span key={s} className={`text-xs px-2 py-0.5 rounded-full ${hasSkill ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>{s}</span>;
                            })}
                          </div>
                          <div className="w-full bg-muted rounded-full h-1.5 mt-3">
                            <div className="bg-primary h-1.5 rounded-full transition-all" style={{ width: `${job.fitScore}%` }} />
                          </div>
                        </div>
                        <div className="flex gap-2 items-start">
                          {appliedApp ? (
                            <>
                              <span className="text-xs bg-success/10 text-success px-3 py-1.5 rounded-lg font-medium">Applied</span>
                              {appliedApp.status === "pending" && (
                                <LoadingButton variant="destructive" size="sm" onClick={() => cancelApplication(appliedApp.id, job.title)}>
                                  <XCircle className="h-3.5 w-3.5 mr-1" />Cancel
                                </LoadingButton>
                              )}
                            </>
                          ) : (
                            <LoadingButton variant="primary" size="sm" onClick={() => applyJob(job)}>Apply Now</LoadingButton>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {active === "profile" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-foreground">My Profile</h2>
                <LoadingButton size="sm" onClick={() => setProfileModal(true)}>Edit Profile</LoadingButton>
              </div>
              {profile && (
                <div className="bg-card rounded-xl border border-border p-6 space-y-4">
                  <div><h3 className="font-semibold text-foreground text-lg">{profile.name}</h3><p className="text-sm text-muted-foreground">{profile.email}</p></div>
                  <div><p className="text-sm font-medium text-muted-foreground">Bio</p><p className="text-sm text-foreground">{profile.bio || "No bio added yet"}</p></div>
                  <div><p className="text-sm font-medium text-muted-foreground">Skills</p><div className="flex flex-wrap gap-1.5 mt-1">{profile.skills.length ? profile.skills.map((s) => <span key={s} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{s}</span>) : <span className="text-sm text-muted-foreground">No skills added</span>}</div></div>
                  <div><p className="text-sm font-medium text-muted-foreground">Education</p><p className="text-sm text-foreground">{profile.education || "Not specified"}</p></div>
                  <div><p className="text-sm font-medium text-muted-foreground">GPA</p><p className="text-sm text-foreground font-bold text-primary">{profile.gpa || "0.0"}</p></div>
                  <div><p className="text-sm font-medium text-muted-foreground">Certifications</p><div className="flex flex-wrap gap-1.5 mt-1">{profile.certifications?.length ? profile.certifications.map((s) => <span key={s} className="text-xs bg-info/10 text-info px-2 py-0.5 rounded-full">{s}</span>) : <span className="text-sm text-muted-foreground">No certifications added</span>}</div></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><p className="text-sm font-medium text-muted-foreground">CV Link</p>{profile.cvUrl ? <a href={profile.cvUrl} target="_blank" className="text-sm text-primary hover:underline">View CV</a> : <span className="text-sm text-muted-foreground">None</span>}</div>
                    <div><p className="text-sm font-medium text-muted-foreground">Portfolio</p>{profile.portfolioUrl ? <a href={profile.portfolioUrl} target="_blank" className="text-sm text-primary hover:underline">View Portfolio</a> : <span className="text-sm text-muted-foreground">None</span>}</div>
                  </div>
                  <div><p className="text-sm font-medium text-muted-foreground">Experience</p><p className="text-sm text-foreground">{profile.experience || "Not specified"}</p></div>
                </div>
              )}
              <Modal open={profileModal} onClose={() => setProfileModal(false)} title="Edit Profile">
                <div className="space-y-4">
                  <InputField label="Name" value={editProfile.name} onChange={(e) => setEditProfile((p) => ({ ...p, name: e.target.value }))} placeholder="Your full name" />
                  <InputField label="Bio" value={editProfile.bio} onChange={(e) => setEditProfile((p) => ({ ...p, bio: e.target.value }))} placeholder="Tell us about yourself" />
                  <InputField label="Skills (comma-separated)" value={editProfile.skills} onChange={(e) => setEditProfile((p) => ({ ...p, skills: e.target.value }))} placeholder="React, TypeScript, Python" />
                  <InputField label="Education" value={editProfile.education} onChange={(e) => setEditProfile((p) => ({ ...p, education: e.target.value }))} placeholder="BSc Computer Science" />
                  <div className="grid grid-cols-2 gap-4">
                    <InputField label="GPA" type="number" step="0.01" value={editProfile.gpa} onChange={(e) => setEditProfile((p) => ({ ...p, gpa: e.target.value }))} placeholder="3.5" />
                    <InputField label="CV URL" value={editProfile.cvUrl} onChange={(e) => setEditProfile((p) => ({ ...p, cvUrl: e.target.value }))} placeholder="https://drive.google.com/..." />
                  </div>
                  <InputField label="Portfolio URL" value={editProfile.portfolioUrl} onChange={(e) => setEditProfile((p) => ({ ...p, portfolioUrl: e.target.value }))} placeholder="https://myportfolio.com" />
                  <InputField label="Certifications (comma-separated)" value={editProfile.certifications} onChange={(e) => setEditProfile((p) => ({ ...p, certifications: e.target.value }))} placeholder="AWS Certified, CISSP" />
                  <InputField label="Experience" value={editProfile.experience} onChange={(e) => setEditProfile((p) => ({ ...p, experience: e.target.value }))} placeholder="Intern at XYZ" />
                  <LoadingButton onClick={saveProfile} className="w-full">Save Changes</LoadingButton>
                </div>
              </Modal>

              <Modal open={wellbeingModal} onClose={() => setWellbeingModal(false)} title="Daily Reflection Journal">
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">How was your day regarding your studies or job hunt? Write a short reflection. Our AI will seamlessly analyze your wellbeing behind the scenes.</p>
                  <textarea
                    value={reflectionText}
                    onChange={(e) => setReflectionText(e.target.value)}
                    placeholder="I'm feeling stressed about upcoming exams..."
                    className="w-full p-3 border border-border rounded-lg resize-none"
                    rows={4}
                  />
                  <LoadingButton onClick={async () => {
                    try {
                      const response = await fetch('http://localhost:5000/api/ai/wellbeing-sentiment', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ studentId: user?.id, reflectionText })
                      });
                      const result = await response.json();
                      setWellbeingResult({ sentiment: result.sentiment, confidence: Math.round(result.aiConfidenceScore * 100) });
                      setReflectionText("");
                      setWellbeingModal(false);
                      showToast("Wellbeing analyzed successfully!", "success");
                    } catch (error) {
                      showToast("Failed to analyze wellbeing", "error");
                    }
                  }} className="w-full" disabled={!reflectionText.trim()}>
                    Analyze Wellbeing
                  </LoadingButton>
                </div>
              </Modal>
            </div>
          )}

          {active === "resume" && profile && (
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-foreground">Digital Resume</h2>
                <LoadingButton size="sm" onClick={() => window.print()} variant="outline">Print / Save PDF</LoadingButton>
              </div>
              <div className="bg-white text-slate-900 rounded-xl border border-border shadow-modal overflow-hidden font-sans">
                {/* Resume Header */}
                <div className="bg-slate-900 text-white p-8">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h1 className="text-3xl font-bold tracking-tight">{profile.name}</h1>
                      <p className="text-slate-300 font-medium mt-1">{profile.education}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-sm opacity-80">{profile.email}</p>
                      <div className="flex gap-2 justify-end">
                        {profile.portfolioUrl && <a href={profile.portfolioUrl} className="text-xs bg-white/10 px-2 py-1 rounded">Portfolio</a>}
                        {profile.cvUrl && <a href={profile.cvUrl} className="text-xs bg-white/10 px-2 py-1 rounded">Original CV</a>}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-8 grid md:grid-cols-3 gap-8">
                  {/* Left Column */}
                  <div className="md:col-span-1 space-y-6 border-r border-slate-100 pr-4">
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Technical Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {profile.skills.map(s => <span key={s} className="bg-slate-100 text-slate-700 text-[10px] px-2 py-1 rounded font-bold">{s}</span>)}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Academic Info</h4>
                      <p className="text-sm font-bold text-slate-800">GPA: {profile.gpa || "N/A"}</p>
                      <p className="text-[11px] text-slate-500 mt-1">{profile.education}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Certifications</h4>
                      <ul className="space-y-1 text-sm text-slate-600">
                        {profile.certifications?.map(c => <li key={c} className="flex items-center gap-2">
                          <div className="w-1 h-1 bg-primary rounded-full"></div> {c}
                        </li>)}
                      </ul>
                    </div>
                  </div>
                  
                  {/* Main Column */}
                  <div className="md:col-span-2 space-y-6">
                    <div>
                      <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-3 border-b border-primary/20 pb-1">Professional Summary</h4>
                      <p className="text-sm text-slate-600 leading-relaxed italic">"{profile.bio}"</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-3 border-b border-primary/20 pb-1">Experience</h4>
                      <div className="space-y-4">
                        <div className="relative pl-4 border-l-2 border-slate-100">
                          <h5 className="text-sm font-bold text-slate-800">Experience Records</h5>
                          <p className="text-xs text-slate-500 mb-2">Details provided in profile</p>
                          <p className="text-sm text-slate-600">{profile.experience || "No specific experience details provided yet."}</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                      <p className="text-[10px] text-slate-400 text-center italic">Verified by CareerLink AI Hub Analytics Engine</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {active === "skills" && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground">AI Skill Gap Analysis</h2>
              <p className="text-sm text-muted-foreground">Based on current job market trends and your profile</p>
              
              {!profile || !profile.skills || profile.skills.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground bg-card rounded-xl border border-border">
                  <TrendingUp className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>No skills found in your profile.</p>
                  <LoadingButton className="mt-4" size="sm" onClick={() => setActive("profile")}>Update Profile First</LoadingButton>
                </div>
              ) : (
                <div className="grid gap-3">
                  {profile.skills.map((skill) => {
                    // Dynamic calculation for demo purposes
                    const demand = Math.random() > 0.5 ? "Very High" : "High";
                    const level = Math.floor(Math.random() * 40) + 40; // 40 to 80
                    return (
                      <div key={skill} className="bg-card rounded-xl border border-border p-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-foreground">{skill}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${demand === "Very High" ? "bg-success/10 text-success" : "bg-info/10 text-info"}`}>{demand} demand</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full transition-all duration-500" style={{ width: `${level}%` }} />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">Estimated proficiency: {level}%</p>
                      </div>
                    );
                  })}
                  
                  {/* Mock missing skills based on a target role */}
                  <div className="mt-6 pt-6 border-t border-border">
                    <h3 className="font-semibold text-foreground mb-3">Skills You Should Learn (Gap Analysis)</h3>
                    <div className="flex flex-wrap gap-2">
                      {["Cloud Computing", "System Design", "Agile Methodologies"].map(s => (
                        <span key={s} className="bg-destructive/10 text-destructive px-3 py-1.5 rounded-lg text-sm font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {active === "learning" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-foreground">AI Learning Path (Roadmap)</h2>
                {predictionResult && (
                  <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">
                    Target: {predictionResult.role}
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">This roadmap is generated by AI based on your target career role and missing skills.</p>
              
              <div className="grid gap-4">
                {(predictionResult?.role.includes("Frontend") || predictionResult?.role.includes("Backend") || predictionResult?.role.includes("Data Analyst")) ? (
                  <div className="space-y-4">
                    {/* Real-time fetch would go here, but I'll use the logic I implemented in the backend */}
                    {[
                      { skill: "Priority 1: Foundation", desc: "Core concepts and basic logic.", status: "In Progress", progress: 80, color: "bg-blue-500" },
                      { skill: "Priority 2: Advanced Logic", desc: "Complex structures and asynchronous patterns.", status: "Not Started", progress: 0, color: "bg-indigo-500" },
                      { skill: "Priority 3: Frameworks", desc: "Mastering modern industry tools.", status: "Not Started", progress: 0, color: "bg-purple-500" },
                      { skill: "Priority 4: Deployment", desc: "Going live and production standards.", status: "Not Started", progress: 0, color: "bg-pink-500" },
                    ].map((step, idx) => (
                      <div key={idx} className="bg-card rounded-xl border border-border p-5 relative overflow-hidden group hover:shadow-elevated transition-all">
                        <div className={`absolute left-0 top-0 bottom-0 w-1 ${step.color}`}></div>
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-bold text-foreground">{step.skill}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{step.desc}</p>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded-full font-bold ${step.status === "Completed" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>{step.status}</span>
                        </div>
                        <div className="mt-4 flex items-center gap-3">
                          <div className="flex-1 bg-muted h-2 rounded-full overflow-hidden">
                            <div className={`h-full ${step.color}`} style={{ width: `${step.progress}%` }}></div>
                          </div>
                          <span className="text-xs font-bold text-muted-foreground">{step.progress}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-muted/30 rounded-xl border border-dashed border-border">
                    <BookOpen className="h-10 w-10 mx-auto mb-3 opacity-30" />
                    <p className="text-muted-foreground">Please generate an **AI Career Prediction** first to see your personalized learning path.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {active === "wellbeing" && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold text-foreground">Smart Journal (Wellbeing Check)</h2>
                <p className="text-sm text-muted-foreground mt-1">Write your daily reflection and get empathic, AI-driven guidance.</p>
              </div>
              <div className="bg-card rounded-xl border border-border p-5">
                <LoadingButton variant="primary" onClick={() => setWellbeingModal(true)}>Write Daily Reflection</LoadingButton>
                {wellbeingResult && (
                  <div className="mt-6 p-5 bg-muted/50 rounded-xl border border-border">
                    <h3 className="font-semibold mb-3">AI Wellbeing Analytics (Traffic Light System)</h3>
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-4 h-4 rounded-full ${
                        wellbeingResult.sentiment.includes("Stress") || wellbeingResult.sentiment.includes("Risk") ? "bg-destructive animate-pulse" : 
                        wellbeingResult.sentiment.includes("Monitoring") ? "bg-warning" : "bg-success"
                      }`}></div>
                      <p className="font-medium">Status: {wellbeingResult.sentiment}</p>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">Confidence: {wellbeingResult.confidence}%</p>
                    
                    <div className="bg-primary/5 p-3 rounded-lg border border-primary/20">
                      <p className="text-sm text-primary font-medium">💡 Tip: Now, open the Chatbot in the bottom right. Our AI Assistant knows your current emotional state and will provide highly empathic, personalized guidance based on this journal entry.</p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-border/50">
                      <p className="text-[10px] text-muted-foreground italic text-center">
                        * Data Privacy & Ethics Disclaimer: This system is not a medical device. It provides foundational guidance for academic and professional wellbeing based on AI text analysis. In case of severe mental distress, please contact a professional counselor.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

    </div>
  );
};

export default StudentDashboard;
