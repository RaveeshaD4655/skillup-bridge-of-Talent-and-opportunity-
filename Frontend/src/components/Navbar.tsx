import React from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { LogOut, ArrowLeft, Home, User, Bell } from "lucide-react";
import { useToastContext } from "@/context/ToastContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToastContext();

  const handleLogout = () => {
    logout();
    showToast("Logged out successfully", "success");
    navigate("/login");
  };

  const handleBack = () => {
    navigate("/");
  };

  const isDashboard = location.pathname.includes("dashboard");

  return (
    <header className="h-16 border-b border-border bg-card/80 backdrop-blur-md flex items-center px-4 lg:px-6 sticky top-0 z-30">
      <div className="flex items-center gap-3 mr-auto">
        {isDashboard && (
          <button
            onClick={handleBack}
            className="flex items-center justify-center h-9 w-9 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
            title="Go back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        )}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl font-bold text-foreground tracking-tight">
            Skill<span className="text-primary">Up</span>
          </span>
        </Link>
      </div>

      {user && (
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="flex items-center justify-center h-9 w-9 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
            title="Home"
          >
            <Home className="h-4.5 w-4.5" />
          </Link>
          <button className="flex items-center justify-center h-9 w-9 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground relative" title="Notifications">
            <Bell className="h-4.5 w-4.5" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-primary rounded-full" />
          </button>
          <div className="h-6 w-px bg-border mx-1" />
          <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-accent transition-colors cursor-default">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="h-4 w-4 text-primary" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-foreground leading-tight">{user.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center h-9 w-9 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
            title="Logout"
          >
            <LogOut className="h-4.5 w-4.5" />
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
