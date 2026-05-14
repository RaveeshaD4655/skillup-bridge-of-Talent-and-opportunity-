import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useToastContext } from "@/context/ToastContext";
import { findUserByEmail } from "@/utils/storage";
import InputField from "@/components/InputField";
import LoadingButton from "@/components/LoadingButton";
import Modal from "@/components/Modal";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [generatedCode, setGeneratedCode] = useState("");
  const [codeInput, setCodeInput] = useState("");
  const [forgotStep, setForgotStep] = useState<"email" | "code" | "done">("email");

  const { login } = useAuth();
  const { showToast } = useToastContext();
  const navigate = useNavigate();

  const validate = () => {
    const e: Record<string, string> = {};
    if (!email.trim()) e.email = "Email is required";
    if (!password.trim()) e.password = "Password is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const user = findUserByEmail(email);
    if (!user) {
      showToast("No account found with this email", "error");
      setLoading(false);
      return;
    }
    if (user.password !== password) {
      showToast("Incorrect password", "error");
      setLoading(false);
      return;
    }
    login(user);
    showToast(`Welcome back, ${user.name}!`, "success");
    const routes: Record<string, string> = { student: "/student-dashboard", company: "/company-dashboard", university: "/university-dashboard" };
    navigate(routes[user.role]);
    setLoading(false);
  };

  const handleForgotSubmitEmail = () => {
    if (!forgotEmail.trim()) { showToast("Enter your email", "error"); return; }
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    setForgotStep("code");
    showToast(`Reset code: ${code} (simulated email)`, "info");
  };

  const handleVerifyCode = () => {
    if (codeInput === generatedCode) {
      setForgotStep("done");
      showToast("Code verified! Password reset successful.", "success");
    } else {
      showToast("Invalid code. Try again.", "error");
    }
  };

  const closeForgot = () => { setForgotOpen(false); setForgotStep("email"); setForgotEmail(""); setCodeInput(""); setGeneratedCode(""); };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-2xl font-bold text-foreground">Skill<span className="text-primary">Up</span></span>
          </div>
          <p className="text-muted-foreground text-sm">Sign in to your account</p>
        </div>
        <div className="bg-card rounded-xl border border-border shadow-elevated p-6 space-y-5">
          <InputField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" error={errors.email} />
          <InputField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" error={errors.password} />
          <LoadingButton onClick={handleLogin} loading={loading} className="w-full" size="lg">Sign In</LoadingButton>
          <div className="flex items-center justify-between text-sm">
            <button onClick={() => setForgotOpen(true)} className="text-primary hover:underline">Forgot password?</button>
            <Link to="/register" className="text-primary hover:underline">Create account</Link>
          </div>
        </div>
      </div>

      <Modal open={forgotOpen} onClose={closeForgot} title="Reset Password">
        {forgotStep === "email" && (
          <div className="space-y-4">
            <InputField label="Email address" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} placeholder="you@example.com" />
            <LoadingButton onClick={handleForgotSubmitEmail} className="w-full">Send Reset Code</LoadingButton>
          </div>
        )}
        {forgotStep === "code" && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Enter the 6-digit code sent to your email.</p>
            <InputField label="Verification Code" value={codeInput} onChange={(e) => setCodeInput(e.target.value)} placeholder="123456" />
            <LoadingButton onClick={handleVerifyCode} className="w-full">Verify Code</LoadingButton>
          </div>
        )}
        {forgotStep === "done" && (
          <div className="text-center space-y-3">
            <p className="text-success font-medium">Password reset successful!</p>
            <p className="text-sm text-muted-foreground">You can now log in with your new password.</p>
            <LoadingButton onClick={closeForgot} className="w-full" variant="outline">Close</LoadingButton>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Login;
