import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Target,
  FileText,
  Mic,
  Brain,
  TrendingUp,
  ArrowUpRight,
  Lightbulb,
  Send,
  BarChart3,
  BookOpen,
  CheckCircle,
  Clock,
  Calendar,
  ArrowRight,
  Flame,
  Trophy,
  Zap,
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useState } from "react";
import { Link } from "react-router-dom";

const mockInterviewData = [
  { week: "W1", score: 45 },
  { week: "W2", score: 52 },
  { week: "W3", score: 58 },
  { week: "W4", score: 63 },
  { week: "W5", score: 70 },
  { week: "W6", score: 74 },
  { week: "W7", score: 78 },
];

const applicationData = [
  { month: "Jan", sent: 5 },
  { month: "Feb", sent: 12 },
  { month: "Mar", sent: 8 },
  { month: "Apr", sent: 15 },
  { month: "May", sent: 20 },
  { month: "Jun", sent: 18 },
];

const resumeVersionData = [
  { version: "v1", score: 42 },
  { version: "v2", score: 56 },
  { version: "v3", score: 68 },
  { version: "v4", score: 75 },
  { version: "v5", score: 82 },
];

const aiSuggestions = [
  { icon: BookOpen, text: "Improve DBMS concepts — only 40% coverage", priority: "high" },
  { icon: FileText, text: "Add measurable impact to Project 2 in resume", priority: "medium" },
  { icon: Brain, text: "Practice OS scheduling algorithms", priority: "high" },
  { icon: Mic, text: "Work on communication clarity — scored 6/10", priority: "medium" },
  { icon: Target, text: "Apply to 3 more companies matching your profile", priority: "low" },
];

const quickActions = [
  { label: "Upload Resume", icon: FileText, path: "/resume", color: "#8B5CF6" },
  { label: "Find Internships", icon: Target, path: "/internships", color: "#06D6A0" },
  { label: "Track Applications", icon: Send, path: "/applications", color: "#3B82F6" },
  { label: "Analyze Skills", icon: Brain, path: "/skills", color: "#FFB800" },
];

const recentActivity = [
  { text: "Resume updated to v5 — ATS score improved to 82", time: "2 hours ago", icon: FileText, color: "#8B5CF6" },
  { text: "Applied to Google SDE Intern position", time: "5 hours ago", icon: Send, color: "#3B82F6" },
  { text: "Mock interview completed — scored 78/100", time: "1 day ago", icon: Mic, color: "#06D6A0" },
  { text: "Skill gap analysis updated for System Design", time: "2 days ago", icon: Brain, color: "#FFB800" },
];

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-lg">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm font-semibold text-gray-900">{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  const overallScore = 72;
  const resumeScore = 82;
  const interviewScore = 65;
  const skillCoverage = 68;
  const [completedSuggestions, setCompletedSuggestions] = useState<number[]>([]);

  const toggleSuggestion = (index: number) => {
    setCompletedSuggestions((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <DashboardLayout title="Career Readiness Overview" subtitle="Track your placement preparation progress">
      {/* Welcome Banner */}
      <Card className="bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] border-none mb-8 overflow-hidden relative">
        <CardContent className="p-6 relative z-10">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-white">Welcome back, John! 👋</h2>
              <p className="text-white/70">You're making great progress. Keep pushing forward!</p>
              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5">
                  <Flame className="w-4 h-4 text-orange-300" />
                  <span className="text-sm text-white font-medium">7 day streak</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5">
                  <Trophy className="w-4 h-4 text-yellow-300" />
                  <span className="text-sm text-white font-medium">Top 15%</span>
                </div>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <div className="text-center bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <p className="text-4xl font-bold text-white">{overallScore}%</p>
                <p className="text-xs text-white/70 mt-1">Placement Ready</p>
              </div>
            </div>
          </div>
        </CardContent>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-1/3 w-32 h-32 bg-white/5 rounded-full translate-y-1/2" />
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {quickActions.map((action, i) => (
          <Link key={i} to={action.path}>
            <Card className="bg-white border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all cursor-pointer group">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${action.color}12` }}>
                  <action.icon className="w-5 h-5" style={{ color: action.color }} />
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">{action.label}</span>
                <ArrowRight className="w-4 h-4 text-gray-300 ml-auto group-hover:text-gray-500 transition-colors" />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Score Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Overall Readiness", score: overallScore, icon: Target, color: "#8B5CF6", change: "+5%" },
          { label: "Resume Score", score: resumeScore, icon: FileText, color: "#06D6A0", change: "+8%" },
          { label: "Interview Readiness", score: interviewScore, icon: Mic, color: "#FFB800", change: "+3%" },
          { label: "Skill Coverage", score: skillCoverage, icon: Brain, color: "#3B82F6", change: "+4%" },
        ].map((item, i) => (
          <Card key={i} className="bg-white border-gray-100 shadow-sm hover:shadow-md transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${item.color}12` }}>
                  <item.icon className="w-5 h-5" style={{ color: item.color }} />
                </div>
                <div className="flex items-center gap-1 text-emerald-500 text-xs font-medium bg-emerald-50 px-2 py-1 rounded-full">
                  <ArrowUpRight className="w-3 h-3" /> {item.change}
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold" style={{ color: item.color }}>{item.score}</span>
                  <span className="text-sm text-gray-400 mb-1">/100</span>
                </div>
                <p className="text-sm text-gray-500">{item.label}</p>
                <Progress value={item.score} className="h-1.5 bg-gray-100" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Applications Sent */}
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <Send className="w-4 h-4 text-[#8B5CF6]" /> Applications Sent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={applicationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fill: "#9CA3AF", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#9CA3AF", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="sent" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Mock Interview Trend */}
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#06D6A0]" /> Mock Interview Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={mockInterviewData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06D6A0" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#06D6A0" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="week" tick={{ fill: "#9CA3AF", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#9CA3AF", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="score" stroke="#06D6A0" fillOpacity={1} fill="url(#colorScore)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Resume Version Improvements */}
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#FFB800]" /> Resume Improvements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={resumeVersionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="version" tick={{ fill: "#9CA3AF", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#9CA3AF", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="score" stroke="#FFB800" strokeWidth={2} dot={{ fill: "#FFB800", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: AI Suggestions + Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* AI Suggestions - Interactive */}
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-[#FFB800]" /> AI Suggestions
              </CardTitle>
              <Badge variant="outline" className="border-[#8B5CF6]/20 text-[#8B5CF6] bg-[#8B5CF6]/5 text-xs">
                {completedSuggestions.length}/{aiSuggestions.length} done
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {aiSuggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => toggleSuggestion(i)}
                  className={`flex items-center gap-4 p-3 rounded-xl border transition-all w-full text-left ${
                    completedSuggestions.includes(i)
                      ? "bg-emerald-50 border-emerald-200 opacity-60"
                      : "bg-gray-50 border-gray-100 hover:border-[#8B5CF6]/30 hover:bg-[#8B5CF6]/5"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    completedSuggestions.includes(i) ? "bg-emerald-100" : "bg-[#8B5CF6]/10"
                  }`}>
                    {completedSuggestions.includes(i) ? (
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <s.icon className="w-4 h-4 text-[#8B5CF6]" />
                    )}
                  </div>
                  <p className={`text-sm flex-1 ${
                    completedSuggestions.includes(i) ? "text-gray-400 line-through" : "text-gray-600"
                  }`}>{s.text}</p>
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium ${
                      s.priority === "high"
                        ? "bg-red-50 text-red-500"
                        : s.priority === "medium"
                        ? "bg-amber-50 text-amber-500"
                        : "bg-emerald-50 text-emerald-500"
                    }`}
                  >
                    {s.priority}
                  </span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#3B82F6]" /> Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${activity.color}12` }}>
                      <activity.icon className="w-4 h-4" style={{ color: activity.color }} />
                    </div>
                    {i < recentActivity.length - 1 && (
                      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-px h-6 bg-gray-100" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700">{activity.text}</p>
                    <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100">
              <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#8B5CF6]" /> Upcoming Deadlines
              </h4>
              <div className="space-y-2">
                {[
                  { text: "Amazon interview — prepare OS concepts", date: "Mar 8, 2026", urgent: true },
                  { text: "PhonePe offer deadline", date: "Mar 10, 2026", urgent: true },
                  { text: "Resume v6 target completion", date: "Mar 12, 2026", urgent: false },
                ].map((deadline, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                    <span className="text-sm text-gray-600">{deadline.text}</span>
                    <Badge variant="outline" className={`text-xs ${
                      deadline.urgent ? "border-red-200 text-red-500 bg-red-50" : "border-gray-200 text-gray-500"
                    }`}>
                      {deadline.date}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}