import CompanyDashboardLayout from "@/components/CompanyDashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Users, UserCheck, Calendar, Award, TrendingUp, ArrowUpRight, ArrowDownRight,
  Briefcase, Clock, Target, BarChart3, FileText, Star,
} from "lucide-react";

const overviewStats = [
  { label: "Total Candidates Applied", value: "1,247", change: "+12%", up: true, icon: Users, color: "#3B82F6" },
  { label: "Shortlisted Candidates", value: "342", change: "+8%", up: true, icon: UserCheck, color: "#06D6A0" },
  { label: "Interviews Scheduled", value: "89", change: "+15%", up: true, icon: Calendar, color: "#F59E0B" },
  { label: "Offers Released", value: "23", change: "+5%", up: true, icon: Award, color: "#8B5CF6" },
  { label: "Avg Readiness Score", value: "72%", change: "-2%", up: false, icon: Target, color: "#EF4444" },
  { label: "Active Job Listings", value: "8", change: "+3", up: true, icon: Briefcase, color: "#06B6D4" },
];

const funnelStages = [
  { stage: "Applications", count: 1247, pct: 100, color: "#3B82F6" },
  { stage: "Shortlisted", count: 342, pct: 27.4, color: "#8B5CF6" },
  { stage: "Interviewed", count: 89, pct: 7.1, color: "#F59E0B" },
  { stage: "Selected", count: 23, pct: 1.8, color: "#06D6A0" },
];

const recentActivity = [
  { name: "Priya Sharma", action: "Applied for SDE Intern", time: "2 min ago", score: 88 },
  { name: "Rahul Verma", action: "Interview completed", time: "15 min ago", score: 92 },
  { name: "Ananya Singh", action: "Shortlisted for ML Intern", time: "1 hr ago", score: 85 },
  { name: "Karthik Nair", action: "Offer accepted", time: "2 hrs ago", score: 94 },
  { name: "Sneha Patel", action: "Applied for Data Analyst", time: "3 hrs ago", score: 78 },
];

const topCandidates = [
  { name: "Rahul Verma", college: "IIT Delhi", match: 94, skills: ["Python", "ML", "DSA"] },
  { name: "Priya Sharma", college: "IIT Bombay", match: 92, skills: ["React", "Node.js", "AWS"] },
  { name: "Karthik Nair", college: "NIT Trichy", match: 90, skills: ["Java", "Spring", "Docker"] },
  { name: "Ananya Singh", college: "BITS Pilani", match: 88, skills: ["Python", "TensorFlow", "SQL"] },
];

export default function CompanyDashboard() {
  return (
    <CompanyDashboardLayout title="Company Dashboard" subtitle="Overview of your recruitment pipeline">
      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {overviewStats.map((stat, i) => (
          <Card key={i} className="bg-white border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                <span className={`text-xs font-medium flex items-center gap-0.5 ${stat.up ? "text-emerald-500" : "text-red-500"}`}>
                  {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Application Funnel */}
        <Card className="bg-white border-gray-100 shadow-sm lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#3B82F6]" /> Application Funnel Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {funnelStages.map((stage, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">{stage.stage}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold" style={{ color: stage.color }}>{stage.count}</span>
                      <Badge variant="outline" className="text-xs border-gray-200 text-gray-400">{stage.pct}%</Badge>
                    </div>
                  </div>
                  <div className="h-8 bg-gray-50 rounded-lg overflow-hidden relative">
                    <div
                      className="h-full rounded-lg transition-all duration-700 flex items-center justify-end pr-3"
                      style={{ width: `${stage.pct}%`, backgroundColor: stage.color, minWidth: "60px" }}
                    >
                      <span className="text-xs font-bold text-white">{stage.count}</span>
                    </div>
                  </div>
                  {i < funnelStages.length - 1 && (
                    <div className="flex items-center gap-2 text-xs text-gray-400 pl-2">
                      <TrendingUp className="w-3 h-3" />
                      Conversion: {((funnelStages[i + 1].count / stage.count) * 100).toFixed(1)}%
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4">
              {[
                { label: "Avg Hiring Time", value: "18 days", icon: Clock },
                { label: "Drop-off Rate", value: "72.6%", icon: TrendingUp },
                { label: "Offer Accept Rate", value: "87%", icon: Award },
              ].map((m, i) => (
                <div key={i} className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-center">
                  <m.icon className="w-4 h-4 text-[#3B82F6] mx-auto mb-1" />
                  <p className="text-lg font-bold text-gray-900">{m.value}</p>
                  <p className="text-xs text-gray-400">{m.label}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-gray-900">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                <div className="w-8 h-8 rounded-full bg-[#3B82F6]/10 flex items-center justify-center text-xs font-bold text-[#3B82F6] shrink-0">
                  {a.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{a.name}</p>
                  <p className="text-xs text-gray-400">{a.action}</p>
                  <p className="text-xs text-gray-300 mt-0.5">{a.time}</p>
                </div>
                <Badge variant="outline" className="border-emerald-200 text-emerald-500 bg-emerald-50 text-xs shrink-0">{a.score}%</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Top Candidates */}
      <Card className="bg-white border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
            <Star className="w-4 h-4 text-[#F59E0B]" /> Top Candidates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {topCandidates.map((c, i) => (
              <div key={i} className="p-4 rounded-xl bg-gray-50 border border-gray-100 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-sm font-bold text-white">
                    {c.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{c.name}</p>
                    <p className="text-xs text-gray-400">{c.college}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">Match:</span>
                  <Progress value={c.match} className="h-2 flex-1 bg-gray-200" />
                  <span className="text-xs font-bold text-[#3B82F6]">{c.match}%</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {c.skills.map((s) => (
                    <Badge key={s} variant="outline" className="text-xs border-[#3B82F6]/20 text-[#3B82F6] bg-[#3B82F6]/5">{s}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </CompanyDashboardLayout>
  );
}