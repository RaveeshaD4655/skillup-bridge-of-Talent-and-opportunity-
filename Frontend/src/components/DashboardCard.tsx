import React from "react";
import { cn } from "@/lib/utils";

interface DashboardCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  className?: string;
}

const DashboardCard = ({ title, value, subtitle, icon, className }: DashboardCardProps) => (
  <div className={cn("bg-card rounded-xl border border-border p-5 shadow-card hover:shadow-elevated transition-shadow", className)}>
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
        {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      <div className="p-2 bg-primary/10 rounded-lg text-primary">{icon}</div>
    </div>
  </div>
);

export default DashboardCard;
