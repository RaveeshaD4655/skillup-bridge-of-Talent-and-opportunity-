import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useToastContext } from "@/context/ToastContext";
import Navbar from "@/components/Navbar";
import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardCard from "@/components/DashboardCard";
import LoadingButton from "@/components/LoadingButton";
import InputField from "@/components/InputField";
import Modal from "@/components/Modal";

import { getJobs, addJob, getApplications, saveApplications, getStudentProfiles } from "@/utils/storage";
import type { Job, Application, StudentProfile } from "@/data/mockData";
import { Building2, Briefcase, Users, FileText, Search, Plus, CheckCircle, XCircle, Star } from "lucide-react";

const sidebarItems = [
  { label: "Overview", icon: Building2, key: "overview" },
  { label: "Post Job", icon: Plus, key: "postjob" },
  { label: "My Jobs", icon: Briefcase, key: "myjobs" },
  { label: "Applications", icon: FileText, key: "applications" },
  { label: "Search Candidates", icon: Search, key: "candidates" },
];

const CompanyDashboard = () => {
  const { user } = useAuth();
  const { showToast } = useToastContext();
  const [active, setActive] = useState("overview");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [candidateSearch, setCandidateSearch] = useState("");
  const [jobModal, setJobModal] = useState(false);
  const [jobForm, setJobForm] = useState({ title: "", location: "", type: "Full-time", salary: "", description: "", skills: "" });

  useEffect(() => {
    const allJobs = getJobs();
    setJobs(allJobs.filter((j) => j.companyId === user?.id));
    const myJobIds = allJobs.filter((j) => j.companyId === user?.id).map((j) => j.id);
    setApplications(getApplications().filter((a) => myJobIds.includes(a.jobId)));
    setStudents(getStudentProfiles());
  }, [user, active]);

  const handlePostJob = () => {
    if (!jobForm.title || !jobForm.location || !jobForm.salary || !jobForm.description) {
      showToast("Please fill all required fields", "error");
      return;
    }
    const job: Job = {
      id: `j${Date.now()}`,
      title: jobForm.title,
      company: user!.name,
      companyId: user!.id,
      location: jobForm.location,
      type: jobForm.type,
      salary: jobForm.salary,
      description: jobForm.description,
      skills: jobForm.skills.split(",").map((s) => s.trim()).filter(Boolean),
      postedAt: new Date().toISOString().split("T")[0],
    };
    addJob(job);
    setJobs((prev) => [...prev, job]);
    setJobModal(false);
    setJobForm({ title: "", location: "", type: "Full-time", salary: "", description: "", skills: "" });
    showToast("Job posted successfully!", "success");
  };

  const updateAppStatus = (appId: string, status: Application["status"]) => {
    const allApps = getApplications();
    const idx = allApps.findIndex((a) => a.id === appId);
    if (idx >= 0) {
      allApps[idx].status = status;
      saveApplications(allApps);
      setApplications((prev) => prev.map((a) => (a.id === appId ? { ...a, status } : a)));
      showToast(`Application ${status}`, status === "accepted" ? "success" : status === "rejected" ? "error" : "info");
    }
  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(candidateSearch.toLowerCase()) ||
    s.skills.some((sk) => sk.toLowerCase().includes(candidateSearch.toLowerCase()))
  );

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
              <h1 className="text-2xl font-bold text-foreground">Company Dashboard</h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <DashboardCard title="Active Jobs" value={jobs.length} icon={<Briefcase className="h-5 w-5" />} />
                <DashboardCard title="Applications" value={applications.length} icon={<FileText className="h-5 w-5" />} />
                <DashboardCard title="Candidates" value={students.length} icon={<Users className="h-5 w-5" />} />
              </div>
              <div className="bg-card rounded-xl border border-border p-5">
                <h3 className="font-semibold text-foreground mb-3">Quick Actions</h3>
                <div className="flex flex-wrap gap-2">
                  <LoadingButton size="sm" onClick={() => { setActive("postjob"); setJobModal(true); }}>Post New Job</LoadingButton>
                  <LoadingButton variant="outline" size="sm" onClick={() => setActive("candidates")}>Search Candidates</LoadingButton>
                  <LoadingButton variant="outline" size="sm" onClick={() => setActive("applications")}>Review Applications</LoadingButton>
                </div>
              </div>
            </div>
          )}

          {active === "postjob" && (
            <div className="space-y-4 max-w-2xl">
              <h2 className="text-xl font-bold text-foreground">Post a New Job</h2>
              <div className="bg-card rounded-xl border border-border p-6 space-y-4">
                <InputField label="Job Title *" value={jobForm.title} onChange={(e) => setJobForm((p) => ({ ...p, title: e.target.value }))} placeholder="Frontend Developer" />
                <InputField label="Location *" value={jobForm.location} onChange={(e) => setJobForm((p) => ({ ...p, location: e.target.value }))} placeholder="Remote / New York" />
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-foreground">Job Type</label>
                  <select value={jobForm.type} onChange={(e) => setJobForm((p) => ({ ...p, type: e.target.value }))} className="w-full rounded-lg border border-input bg-card px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                    <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option>
                  </select>
                </div>
                <InputField label="Salary Range *" value={jobForm.salary} onChange={(e) => setJobForm((p) => ({ ...p, salary: e.target.value }))} placeholder="$80,000 - $120,000" />
                <InputField label="Description *" value={jobForm.description} onChange={(e) => setJobForm((p) => ({ ...p, description: e.target.value }))} placeholder="Job description..." />
                <InputField label="Required Skills (comma-separated)" value={jobForm.skills} onChange={(e) => setJobForm((p) => ({ ...p, skills: e.target.value }))} placeholder="React, TypeScript, Node.js" />
                <LoadingButton onClick={handlePostJob} className="w-full" size="lg">Post Job</LoadingButton>
              </div>
            </div>
          )}

          {active === "myjobs" && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground">My Posted Jobs</h2>
              {jobs.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground"><Briefcase className="h-12 w-12 mx-auto mb-3 opacity-30" /><p>No jobs posted yet</p></div>
              ) : (
                <div className="grid gap-4">
                  {jobs.map((job) => (
                    <div key={job.id} className="bg-card rounded-xl border border-border p-5">
                      <h3 className="font-semibold text-foreground">{job.title}</h3>
                      <p className="text-sm text-muted-foreground">{job.location} • {job.type} • {job.salary}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">{job.skills.map((s) => <span key={s} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{s}</span>)}</div>
                      <p className="text-xs text-muted-foreground mt-2">Posted: {job.postedAt}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {active === "applications" && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground">Applications</h2>
              {applications.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground"><FileText className="h-12 w-12 mx-auto mb-3 opacity-30" /><p>No applications received</p></div>
              ) : (
                <div className="grid gap-3">
                  {applications.map((app) => {
                    const job = getJobs().find((j) => j.id === app.jobId);
                    return (
                      <div key={app.id} className="bg-card rounded-xl border border-border p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                        <div>
                          <p className="font-medium text-foreground">{app.studentName}</p>
                          <p className="text-sm text-muted-foreground">Applied for: {job?.title || "Unknown"}</p>
                          <p className="text-xs text-muted-foreground">{app.appliedAt}</p>
                        </div>
                        <div className="flex gap-2">
                          {app.status === "pending" && (
                            <>
                              <LoadingButton size="sm" variant="outline" onClick={() => updateAppStatus(app.id, "shortlisted")}><Star className="h-3.5 w-3.5 mr-1" />Shortlist</LoadingButton>
                              <LoadingButton size="sm" onClick={() => updateAppStatus(app.id, "accepted")}><CheckCircle className="h-3.5 w-3.5 mr-1" />Accept</LoadingButton>
                              <LoadingButton size="sm" variant="destructive" onClick={() => updateAppStatus(app.id, "rejected")}><XCircle className="h-3.5 w-3.5 mr-1" />Reject</LoadingButton>
                            </>
                          )}
                          {app.status === "shortlisted" && (
                            <>
                              <LoadingButton size="sm" onClick={() => updateAppStatus(app.id, "accepted")}><CheckCircle className="h-3.5 w-3.5 mr-1" />Accept</LoadingButton>
                              <LoadingButton size="sm" variant="destructive" onClick={() => updateAppStatus(app.id, "rejected")}><XCircle className="h-3.5 w-3.5 mr-1" />Reject</LoadingButton>
                            </>
                          )}
                          {(app.status === "accepted" || app.status === "rejected") && (
                            <span className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${app.status === "accepted" ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`}>{app.status}</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {active === "candidates" && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <h2 className="text-xl font-bold text-foreground">Search Candidates</h2>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input value={candidateSearch} onChange={(e) => setCandidateSearch(e.target.value)} placeholder="Search by name or skill..." className="w-full bg-muted rounded-lg pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
              </div>
              {filteredStudents.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground"><Users className="h-12 w-12 mx-auto mb-3 opacity-30" /><p>No candidates found</p></div>
              ) : (
                <div className="grid gap-3">
                  {filteredStudents.map((s) => (
                    <div key={s.userId} className="bg-card rounded-xl border border-border p-5 hover:shadow-elevated transition-all group">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-foreground text-lg">{s.name}</h3>
                          <p className="text-sm text-muted-foreground">{s.education || "Education not specified"} • GPA: {s.gpa || "N/A"}</p>
                        </div>
                        <div className="text-right">
                          <LoadingButton 
                            size="sm" 
                            variant="outline"
                            className="group-hover:bg-primary group-hover:text-primary-foreground transition-all"
                            onClick={async (e) => {
                              const btn = e.currentTarget;
                              btn.innerText = "Analyzing...";
                              try {
                                const response = await fetch('http://localhost:8000/api/match-candidates', {
                                  method: 'POST',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({ 
                                    student_skills: s.skills,
                                    job_role: "Software Engineer (Backend)" // Placeholder target
                                  })
                                });
                                const result = await response.json();
                                btn.innerText = `AI Match: ${result.matchScore}%`;
                                if (result.matchScore > 80) btn.className += " bg-success/20 text-success border-success";
                                showToast(`AI analyzed ${s.name} with ${result.matchScore}% match score.`, "success");
                              } catch (err) {
                                btn.innerText = "Error";
                              }
                            }}
                          >
                            <Sparkles className="h-3.5 w-3.5 mr-2" /> AI Match Score
                          </LoadingButton>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {s.skills.map((sk) => (
                          <span key={sk} className="text-[10px] bg-primary/10 text-primary px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">{sk}</span>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t border-border/50 flex justify-between items-center">
                        <p className="text-xs text-muted-foreground italic">Powered by Cosine Similarity ML Logic</p>
                        <LoadingButton size="sm" variant="primary">View Full Profile</LoadingButton>
                      </div>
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

export default CompanyDashboard;
