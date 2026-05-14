import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useToastContext } from "@/context/ToastContext";
import { getUsers, addUser, findUserByEmail } from "@/utils/storage";
import { updateStudentProfile } from "@/utils/storage";
import InputField from "@/components/InputField";
import LoadingButton from "@/components/LoadingButton";


const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" as const });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const { showToast } = useToastContext();
  const navigate = useNavigate();

  const set = (key: string, val: string) => setForm((prev) => ({ ...prev, [key]: val }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    else if (!/^[a-zA-Z\s]+$/.test(form.name)) e.name = "Name can only contain letters";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email format";
    if (!form.password.trim()) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    if (findUserByEmail(form.email)) {
      showToast("An account with this email already exists", "error");
      setLoading(false);
      return;
    }
    const id = `${form.role[0]}${Date.now()}`;
    addUser({ id, ...form });
    if (form.role === "student") {
      updateStudentProfile({ userId: id, name: form.name, email: form.email, bio: "", skills: [], education: "", experience: "", avatar: "" });
    }
    showToast("Account created successfully! Please sign in.", "success");
    navigate("/login");
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-2xl font-bold text-foreground">Skill<span className="text-primary">Up</span></span>
          </div>
          <p className="text-muted-foreground text-sm">Create your account</p>
        </div>
        <div className="bg-card rounded-xl border border-border shadow-elevated p-6 space-y-5">
          <InputField label="Full Name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="John Doe" error={errors.name} />
          <InputField label="Email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" error={errors.email} />
          <InputField label="Password" type="password" value={form.password} onChange={(e) => set("password", e.target.value)} placeholder="Min 6 characters" error={errors.password} />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-foreground">Role</label>
            <select
              value={form.role}
              onChange={(e) => set("role", e.target.value)}
              className="w-full rounded-lg border border-input bg-card px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="student">Student</option>
              <option value="company">Company</option>
              <option value="university">Higher Education Institute</option>
            </select>
          </div>
          <LoadingButton onClick={handleRegister} loading={loading} className="w-full" size="lg">Create Account</LoadingButton>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account? <Link to="/login" className="text-primary hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
