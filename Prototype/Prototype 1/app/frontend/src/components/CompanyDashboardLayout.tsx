import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  Brain,
  Briefcase,
  MessageSquare,
  Zap,
  LogOut,
  Building2,
  ChevronLeft,
  ChevronRight,
  Flame,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface CompanyDashboardLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

const navItems = [
  { icon: LayoutDashboard, label: "Overview", path: "/company/dashboard" },
  { icon: Users, label: "Candidates", path: "/company/candidates" },
  { icon: Flame, label: "Skill Heatmap", path: "/company/skills" },
  { icon: Brain, label: "Interview Insights", path: "/company/interviews" },
  { icon: Briefcase, label: "Job Listings", path: "/company/jobs" },
  { icon: MessageSquare, label: "Feedback", path: "/company/feedback" },
];

export default function CompanyDashboardLayout({ children, title, subtitle }: CompanyDashboardLayoutProps) {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F9FC] flex">
      {/* Sidebar */}
      <aside className={`${collapsed ? "w-[72px]" : "w-[240px]"} bg-white border-r border-gray-100 flex flex-col transition-all duration-300 shrink-0 sticky top-0 h-screen shadow-sm`}>
        <div className={`p-4 flex items-center ${collapsed ? "justify-center" : "gap-3"}`}>
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] flex items-center justify-center shrink-0">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div>
              <span className="text-base font-bold bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] bg-clip-text text-transparent">Skillectra</span>
              <p className="text-[10px] text-gray-400 -mt-0.5">Company Portal</p>
            </div>
          )}
        </div>

        <nav className="flex-1 px-3 py-2 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#3B82F6]/10 text-[#3B82F6]"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                } ${collapsed ? "justify-center" : ""}`}>
                  <item.icon className={`w-5 h-5 shrink-0 ${isActive ? "text-[#3B82F6]" : ""}`} />
                  {!collapsed && <span>{item.label}</span>}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 space-y-2 border-t border-gray-100">
          <button onClick={() => setCollapsed(!collapsed)} className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors">
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <><ChevronLeft className="w-4 h-4" /> <span>Collapse</span></>}
          </button>
          <Link to="/login">
            <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors ${collapsed ? "justify-center" : ""}`}>
              <LogOut className="w-5 h-5 shrink-0" />
              {!collapsed && <span>Logout</span>}
            </div>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-8 py-5">
          <h1 className="text-xl font-bold text-gray-900">{title}</h1>
          {subtitle && <p className="text-sm text-gray-400 mt-0.5">{subtitle}</p>}
        </header>
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}