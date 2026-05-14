import React from "react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface SidebarItem {
  label: string;
  icon: LucideIcon;
  key: string;
}

interface DashboardSidebarProps {
  items: SidebarItem[];
  active: string;
  onSelect: (key: string) => void;
}

const DashboardSidebar = ({ items, active, onSelect }: DashboardSidebarProps) => (
  <aside className="hidden lg:flex w-56 bg-card border-r border-border flex-col py-4">
    <nav className="flex-1 px-3 space-y-1">
      {items.map((item) => (
        <button
          key={item.key}
          onClick={() => onSelect(item.key)}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
            active === item.key
              ? "bg-primary/10 text-primary"
              : "text-muted-foreground hover:bg-accent hover:text-foreground"
          )}
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </button>
      ))}
    </nav>
  </aside>
);

export default DashboardSidebar;
