import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useToastContext } from "@/context/ToastContext";
import Navbar from "@/components/Navbar";
import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardCard from "@/components/DashboardCard";
import LoadingButton from "@/components/LoadingButton";
import InputField from "@/components/InputField";

import { getCourses, addCourse, getStudentProfiles, getPartners, addPartner } from "@/utils/storage";
import type { Course, StudentProfile } from "@/data/mockData";
import { GraduationCap, BookOpen, Users, Handshake, Plus, TrendingUp } from "lucide-react";

const sidebarItems = [
  { label: "Overview", icon: GraduationCap, key: "overview" },
  { label: "Courses", icon: BookOpen, key: "courses" },
  { label: "Students", icon: Users, key: "students" },
  { label: "Skill Gap", icon: TrendingUp, key: "skillgap" },
  { label: "Partners", icon: Handshake, key: "partners" },
];

const skillGapData = [
  { skill: "AI / Machine Learning", demand: 92, supply: 35 },
  { skill: "Cloud Computing", demand: 88, supply: 45 },
  { skill: "Cybersecurity", demand: 85, supply: 30 },
  { skill: "Data Engineering", demand: 80, supply: 40 },
  { skill: "DevOps", demand: 75, supply: 50 },
  { skill: "Blockchain", demand: 60, supply: 20 },
];

const UniversityDashboard = () => {
  const { user } = useAuth();
  const { showToast } = useToastContext();
  const [active, setActive] = useState("overview");
  const [courses, setCourses] = useState<Course[]>([]);
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [partners, setPartners] = useState<string[]>([]);
  const [courseForm, setCourseForm] = useState({ name: "", duration: "", skills: "" });
  const [partnerName, setPartnerName] = useState("");

  useEffect(() => {
    setCourses(getCourses().filter((c) => c.universityId === user?.id));
    setStudents(getStudentProfiles());
    setPartners(getPartners());
  }, [user, active]);

  const handleAddCourse = () => {
    if (!courseForm.name || !courseForm.duration) { showToast("Fill required fields", "error"); return; }
    const course: Course = {
      id: `cr${Date.now()}`,
      name: courseForm.name,
      universityId: user!.id,
      duration: courseForm.duration,
      students: 0,
      skills: courseForm.skills.split(",").map((s) => s.trim()).filter(Boolean),
    };
    addCourse(course);
    setCourses((prev) => [...prev, course]);
    setCourseForm({ name: "", duration: "", skills: "" });
    showToast("Course added!", "success");
  };

  const handleAddPartner = () => {
    if (!partnerName.trim()) { showToast("Enter company name", "error"); return; }
    if (partners.includes(partnerName.trim())) { showToast("Already a partner", "info"); return; }
    addPartner(partnerName.trim());
    setPartners((prev) => [...prev, partnerName.trim()]);
    setPartnerName("");
    showToast("Partner added!", "success");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <DashboardSidebar items={sidebarItems} active={active} onSelect={setActive} />
        <main className="flex-1 p-4 lg:p-6 animate-fade-in overflow-auto">
          <div className="lg:hidden flex gap-2 overflow-x-auto pb-4 mb-4">
            {sidebarItems.map((item) => (
              <button key={item.key} onClick={() => setActive(item.key)} className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${active === item.key ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                {item.label}
              </button>
            ))}
          </div>

          {active === "overview" && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold text-foreground">Institute Dashboard</h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <DashboardCard title="Courses" value={courses.length} icon={<BookOpen className="h-5 w-5" />} />
                <DashboardCard title="Students" value={students.length} icon={<Users className="h-5 w-5" />} />
                <DashboardCard title="Partners" value={partners.length} icon={<Handshake className="h-5 w-5" />} />
                <DashboardCard title="Skill Gaps" value={skillGapData.length} icon={<TrendingUp className="h-5 w-5" />} />
              </div>
            </div>
          )}

          {active === "courses" && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground">Manage Courses</h2>
              <div className="bg-card rounded-xl border border-border p-5 space-y-4 max-w-lg">
                <InputField label="Course Name *" value={courseForm.name} onChange={(e) => setCourseForm((p) => ({ ...p, name: e.target.value }))} placeholder="Data Science" />
                <InputField label="Duration *" value={courseForm.duration} onChange={(e) => setCourseForm((p) => ({ ...p, duration: e.target.value }))} placeholder="4 years" />
                <InputField label="Skills (comma-separated)" value={courseForm.skills} onChange={(e) => setCourseForm((p) => ({ ...p, skills: e.target.value }))} placeholder="Python, Statistics" />
                <LoadingButton onClick={handleAddCourse} size="sm"><Plus className="h-4 w-4 mr-1" />Add Course</LoadingButton>
              </div>
              {courses.length > 0 && (
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-muted"><tr><th className="text-left p-3 font-medium text-muted-foreground">Course</th><th className="text-left p-3 font-medium text-muted-foreground">Duration</th><th className="text-left p-3 font-medium text-muted-foreground">Skills</th></tr></thead>
                    <tbody>
                      {courses.map((c) => (
                        <tr key={c.id} className="border-t border-border">
                          <td className="p-3 text-foreground font-medium">{c.name}</td>
                          <td className="p-3 text-muted-foreground">{c.duration}</td>
                          <td className="p-3"><div className="flex flex-wrap gap-1">{c.skills.map((s) => <span key={s} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{s}</span>)}</div></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {active === "students" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-foreground">Student Management & AI Insights</h2>
                <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">Powered by Random Forest Classifier</span>
              </div>
              {students.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground"><Users className="h-12 w-12 mx-auto mb-3 opacity-30" /><p>No students registered</p></div>
              ) : (
                <div className="bg-card rounded-xl border border-border overflow-hidden shadow-card">
                  <table className="w-full text-sm">
                    <thead className="bg-muted">
                      <tr>
                        <th className="text-left p-4 font-bold text-muted-foreground">Student Name</th>
                        <th className="text-left p-4 font-bold text-muted-foreground">Performance (GPA)</th>
                        <th className="text-left p-4 font-bold text-muted-foreground">AI Risk Status</th>
                        <th className="text-left p-4 font-bold text-muted-foreground">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((s) => (
                        <tr key={s.userId} className="border-t border-border hover:bg-muted/30 transition-colors">
                          <td className="p-4">
                            <div className="font-bold text-foreground">{s.name}</div>
                            <div className="text-xs text-muted-foreground">{s.email}</div>
                          </td>
                          <td className="p-4">
                            <span className="font-bold text-primary">{s.gpa || "N/A"}</span>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <LoadingButton 
                                size="sm" 
                                variant="outline" 
                                className="text-[10px] h-7"
                                onClick={async (e) => {
                                  const btn = e.currentTarget;
                                  btn.innerText = "Analyzing...";
                                  try {
                                    const response = await fetch('http://localhost:8000/api/predict-student-risk', {
                                      method: 'POST',
                                      headers: { 'Content-Type': 'application/json' },
                                      body: JSON.stringify({ 
                                        gpa: s.gpa || 2.8,
                                        sentiment_score: 65, // Mock sentiment
                                        skill_progress: 40, // Mock progress
                                        engagement_days: 15 // Mock engagement
                                      })
                                    });
                                    const result = await response.json();
                                    btn.innerText = result.status;
                                    btn.className = `text-[10px] h-7 font-bold px-3 rounded-full ${result.status === "At-Risk" ? "bg-destructive text-white border-none" : "bg-success text-white border-none"}`;
                                    showToast(`${s.name} analyzed: ${result.status}`, result.status === "At-Risk" ? "warning" : "success");
                                  } catch (err) {
                                    btn.innerText = "Error";
                                  }
                                }}
                              >
                                <Sparkles className="h-3 w-3 mr-1" /> Run AI Risk Check
                              </LoadingButton>
                            </div>
                          </td>
                          <td className="p-4">
                            <LoadingButton size="sm" variant="secondary">View Analytics</LoadingButton>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {active === "skillgap" && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground">Skill Gap Analysis</h2>
              <p className="text-sm text-muted-foreground">Industry demand vs. current student supply (simulated AI data)</p>
              <div className="grid gap-3">
                {skillGapData.map((sg) => (
                  <div key={sg.skill} className="bg-card rounded-xl border border-border p-4">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-medium text-foreground">{sg.skill}</span>
                      <span className="text-xs text-destructive font-medium">Gap: {sg.demand - sg.supply}%</span>
                    </div>
                    <div className="space-y-2">
                      <div><p className="text-xs text-muted-foreground mb-1">Industry Demand</p><div className="w-full bg-muted rounded-full h-2"><div className="bg-primary h-2 rounded-full" style={{ width: `${sg.demand}%` }} /></div></div>
                      <div><p className="text-xs text-muted-foreground mb-1">Student Supply</p><div className="w-full bg-muted rounded-full h-2"><div className="bg-success h-2 rounded-full" style={{ width: `${sg.supply}%` }} /></div></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === "partners" && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground">Partner Companies</h2>
              <div className="flex gap-2 max-w-md">
                <input value={partnerName} onChange={(e) => setPartnerName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleAddPartner()} placeholder="Company name" className="flex-1 bg-muted rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
                <LoadingButton size="sm" onClick={handleAddPartner}><Plus className="h-4 w-4 mr-1" />Add</LoadingButton>
              </div>
              {partners.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground"><Handshake className="h-12 w-12 mx-auto mb-3 opacity-30" /><p>No partners yet</p></div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {partners.map((p) => (
                    <div key={p} className="bg-card rounded-xl border border-border p-4 flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold">{p[0]}</div>
                      <span className="font-medium text-foreground">{p}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

    </div>
  );
};

export default UniversityDashboard;
