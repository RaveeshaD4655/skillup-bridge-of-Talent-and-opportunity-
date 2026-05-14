import {
  defaultUsers,
  defaultJobs,
  defaultApplications,
  defaultCourses,
  defaultStudentProfiles,
  defaultPartners,
  type User,
  type Job,
  type Application,
  type Course,
  type StudentProfile,
} from "@/data/mockData";

function getOrInit<T>(key: string, defaults: T): T {
  const stored = localStorage.getItem(key);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(key, JSON.stringify(defaults));
  return defaults;
}

function save<T>(key: string, data: T) {
  localStorage.setItem(key, JSON.stringify(data));
}

// Users
export const getUsers = (): User[] => getOrInit("sb_users", defaultUsers);
export const saveUsers = (u: User[]) => save("sb_users", u);
export const addUser = (u: User) => { const users = getUsers(); users.push(u); saveUsers(users); };
export const findUserByEmail = (email: string) => getUsers().find((u) => u.email === email);

// Jobs
export const getJobs = (): Job[] => getOrInit("sb_jobs", defaultJobs);
export const saveJobs = (j: Job[]) => save("sb_jobs", j);
export const addJob = (j: Job) => { const jobs = getJobs(); jobs.push(j); saveJobs(jobs); };

// Applications
export const getApplications = (): Application[] => getOrInit("sb_applications", defaultApplications);
export const saveApplications = (a: Application[]) => save("sb_applications", a);
export const addApplication = (a: Application) => { const apps = getApplications(); apps.push(a); saveApplications(apps); };
export const removeApplication = (appId: string) => {
  const apps = getApplications().filter((a) => a.id !== appId);
  saveApplications(apps);
};

// Courses
export const getCourses = (): Course[] => getOrInit("sb_courses", defaultCourses);
export const saveCourses = (c: Course[]) => save("sb_courses", c);
export const addCourse = (c: Course) => { const courses = getCourses(); courses.push(c); saveCourses(courses); };

// Student Profiles
export const getStudentProfiles = (): StudentProfile[] => getOrInit("sb_profiles", defaultStudentProfiles);
export const saveStudentProfiles = (p: StudentProfile[]) => save("sb_profiles", p);
export const getStudentProfile = (userId: string) => getStudentProfiles().find((p) => p.userId === userId);
export const updateStudentProfile = (profile: StudentProfile) => {
  const profiles = getStudentProfiles();
  const idx = profiles.findIndex((p) => p.userId === profile.userId);
  if (idx >= 0) profiles[idx] = profile;
  else profiles.push(profile);
  saveStudentProfiles(profiles);
};

// Partners
export const getPartners = (): string[] => getOrInit("sb_partners", defaultPartners);
export const savePartners = (p: string[]) => save("sb_partners", p);
export const addPartner = (name: string) => { const partners = getPartners(); if (!partners.includes(name)) { partners.push(name); savePartners(partners); } };
