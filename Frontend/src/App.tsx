import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/context/ToastContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import StudentDashboard from "./pages/StudentDashboard";
import CompanyDashboard from "./pages/CompanyDashboard";
import UniversityDashboard from "./pages/UniversityDashboard";
import NotFound from "./pages/NotFound";
import Chatbot from "./components/Chatbot";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <ToastProvider>
        <TooltipProvider>
          <BrowserRouter>
            <div className="relative min-h-screen">
              <div className="bg-mesh-glow">
                <div className="bg-primary w-[500px] h-[500px] -top-24 -left-24" />
                <div className="bg-info w-[400px] h-[400px] top-1/2 -right-24" />
                <div className="bg-primary w-[300px] h-[300px] bottom-24 left-1/2" />
              </div>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/home" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                  path="/student-dashboard"
                  element={<ProtectedRoute allowedRole="student"><StudentDashboard /></ProtectedRoute>}
                />
                <Route
                  path="/company-dashboard"
                  element={<ProtectedRoute allowedRole="company"><CompanyDashboard /></ProtectedRoute>}
                />
                <Route
                  path="/university-dashboard"
                  element={<ProtectedRoute allowedRole="university"><UniversityDashboard /></ProtectedRoute>}
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
              <Chatbot />
            </div>
          </BrowserRouter>
        </TooltipProvider>
      </ToastProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
