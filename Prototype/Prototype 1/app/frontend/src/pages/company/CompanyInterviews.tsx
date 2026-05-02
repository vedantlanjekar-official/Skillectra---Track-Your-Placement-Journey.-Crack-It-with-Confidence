import CompanyDashboardLayout from "@/components/CompanyDashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Brain, BarChart3, Target, Users, TrendingUp, Star, Award, Zap,
  ArrowUpDown, Settings, CheckCircle, Mic, Code, MessageSquare,
} from "lucide-react";
import { useState } from "react";

interface CandidateInsight {
  name: string; avatar: string; college: string;
  mockScore: number; realScore: number; commTrend: number; techAccuracy: number; confidence: number;
  overallRank: number; domain: string;
}

const candidateInsights: CandidateInsight[] = [
  { name: "Rahul Verma", avatar: "RV", college: "IIT Delhi", mockScore: 82, realScore: 88, commTrend: 85, techAccuracy: 92, confidence: 87, overallRank: 1, domain: "ML/AI" },
  { name: "Priya Sharma", avatar: "PS", college: "IIT Bombay", mockScore: 78, realScore: 85, commTrend: 90, techAccuracy: 86, confidence: 88, overallRank: 2, domain: "Full Stack" },
  { name: "Arjun Reddy", avatar: "AR", college: "IIT Madras", mockScore: 80, realScore: 84, commTrend: 78, techAccuracy: 90, confidence: 82, overallRank: 3, domain: "Backend" },
  { name: "Karthik Nair", avatar: "KN", college: "NIT Trichy", mockScore: 75, realScore: 82, commTrend: 88, techAccuracy: 84, confidence: 80, overallRank: 4, domain: "Backend" },
  { name: "Ananya Singh", avatar: "AS", college: "BITS Pilani", mockScore: 72, realScore: 80, commTrend: 82, techAccuracy: 78, confidence: 84, overallRank: 5, domain: "Data Science" },
  { name: "Sneha Patel", avatar: "SP", college: "IIIT Hyderabad", mockScore: 68, realScore: 74, commTrend: 80, techAccuracy: 72, confidence: 76, overallRank: 6, domain: "Embedded" },
];

const defaultWeights = { dsa: 40, projects: 30, communication: 15, experience: 15 };

export default function CompanyInterviews() {
  const [weights, setWeights] = useState(defaultWeights);

  const updateWeight = (key: keyof typeof weights, val: number) => {
    const newWeights = { ...weights, [key]: val };
    const total = Object.values(newWeights).reduce((a, b) => a + b, 0);
    if (total <= 100) setWeights(newWeights);
  };

  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);

  const rankedCandidates = [...candidateInsights].sort((a, b) => {
    const scoreA = (a.techAccuracy * weights.dsa / 100) + (a.mockScore * weights.projects / 100) + (a.commTrend * weights.communication / 100) + (a.confidence * weights.experience / 100);
    const scoreB = (b.techAccuracy * weights.dsa / 100) + (b.mockScore * weights.projects / 100) + (b.commTrend * weights.communication / 100) + (b.confidence * weights.experience / 100);
    return scoreB - scoreA;
  });

  return (
    <CompanyDashboardLayout title="Interview Insights & Smart Shortlisting" subtitle="Evaluate candidate consistency and AI-powered ranking">
      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Interviewed", value: "89", icon: Users, color: "#3B82F6" },
          { label: "Avg Mock Score", value: "76%", icon: Mic, color: "#8B5CF6" },
          { label: "Avg Real Score", value: "82%", icon: Star, color: "#06D6A0" },
          { label: "High Potential", value: "12", icon: Zap, color: "#F59E0B" },
        ].map((s, i) => (
          <Card key={i} className="bg-white border-gray-100 shadow-sm">
            <CardContent className="p-4">
              <s.icon className="w-5 h-5 mb-2" style={{ color: s.color }} />
              <p className="text-2xl font-bold text-gray-900">{s.value}</p>
              <p className="text-xs text-gray-400 mt-1">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Interview Performance Comparison */}
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#3B82F6]" /> Mock vs Real Interview Comparison
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {candidateInsights.map((c) => (
              <div key={c.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-[10px] font-bold text-white">{c.avatar}</div>
                    <span className="text-sm font-medium text-gray-900">{c.name}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-gray-400">Mock: <span className="font-bold text-amber-500">{c.mockScore}%</span></span>
                    <span className="text-gray-400">Real: <span className="font-bold text-emerald-500">{c.realScore}%</span></span>
                    <Badge variant="outline" className={`text-xs ${c.realScore > c.mockScore ? "border-emerald-200 text-emerald-500 bg-emerald-50" : "border-red-200 text-red-500 bg-red-50"}`}>
                      {c.realScore > c.mockScore ? "+" : ""}{c.realScore - c.mockScore}%
                    </Badge>
                  </div>
                </div>
                <div className="flex gap-1 h-4">
                  <div className="h-full rounded-l bg-amber-400" style={{ width: `${c.mockScore * 0.5}%` }} />
                  <div className="h-full rounded-r bg-emerald-400" style={{ width: `${c.realScore * 0.5}%` }} />
                </div>
              </div>
            ))}
            <div className="flex items-center gap-4 text-xs text-gray-400 pt-2">
              <span className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-amber-400" /> Mock Score</span>
              <span className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-emerald-400" /> Real Score</span>
            </div>
          </CardContent>
        </Card>

        {/* Candidate Metrics */}
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <Brain className="w-4 h-4 text-[#8B5CF6]" /> Candidate Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {candidateInsights.slice(0, 4).map((c) => (
              <div key={c.name} className="p-3 rounded-xl bg-gray-50 border border-gray-100 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-[10px] font-bold text-white">{c.avatar}</div>
                    <span className="text-sm font-medium text-gray-900">{c.name}</span>
                  </div>
                  <Badge variant="outline" className="text-xs border-blue-200 text-blue-500 bg-blue-50">{c.domain}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "Communication", value: c.commTrend, icon: MessageSquare, color: "#06D6A0" },
                    { label: "Tech Accuracy", value: c.techAccuracy, icon: Code, color: "#3B82F6" },
                    { label: "Confidence", value: c.confidence, icon: Star, color: "#F59E0B" },
                    { label: "Overall", value: Math.round((c.commTrend + c.techAccuracy + c.confidence) / 3), icon: Target, color: "#8B5CF6" },
                  ].map((m) => (
                    <div key={m.label} className="flex items-center gap-2">
                      <m.icon className="w-3 h-3 shrink-0" style={{ color: m.color }} />
                      <span className="text-xs text-gray-400 flex-1">{m.label}</span>
                      <span className="text-xs font-bold" style={{ color: m.color }}>{m.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Smart Shortlisting Engine */}
      <Card className="bg-white border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#F59E0B]" /> Smart Shortlisting Engine
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Weight Configuration */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <Settings className="w-4 h-4 text-gray-400" /> Custom Weight Allocation
              </h4>
              {[
                { key: "dsa" as const, label: "DSA & Technical", color: "#3B82F6" },
                { key: "projects" as const, label: "Projects & Portfolio", color: "#8B5CF6" },
                { key: "communication" as const, label: "Communication", color: "#06D6A0" },
                { key: "experience" as const, label: "Experience", color: "#F59E0B" },
              ].map((w) => (
                <div key={w.key} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs text-gray-600">{w.label}</Label>
                    <span className="text-xs font-bold" style={{ color: w.color }}>{weights[w.key]}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={weights[w.key]}
                    onChange={(e) => updateWeight(w.key, parseInt(e.target.value))}
                    className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    style={{ accentColor: w.color }}
                  />
                </div>
              ))}
              <div className={`text-xs font-medium ${totalWeight === 100 ? "text-emerald-500" : "text-red-500"}`}>
                Total: {totalWeight}% {totalWeight !== 100 && "(must equal 100%)"}
              </div>
            </div>

            {/* Ranked Candidates */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <ArrowUpDown className="w-4 h-4 text-gray-400" /> AI-Ranked Candidates
              </h4>
              {rankedCandidates.map((c, i) => {
                const compositeScore = Math.round(
                  (c.techAccuracy * weights.dsa / 100) + (c.mockScore * weights.projects / 100) + (c.commTrend * weights.communication / 100) + (c.confidence * weights.experience / 100)
                );
                return (
                  <div key={c.name} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i < 3 ? "bg-gradient-to-br from-[#F59E0B] to-[#F97316] text-white" : "bg-gray-200 text-gray-500"}`}>
                      {i + 1}
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-[10px] font-bold text-white">{c.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900">{c.name}</p>
                      <p className="text-xs text-gray-400">{c.college} • {c.domain}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-[#3B82F6]">{compositeScore}%</p>
                      <p className="text-xs text-gray-400">Composite</p>
                    </div>
                    {i < 3 && (
                      <Badge className="bg-amber-50 text-amber-600 border-amber-200" variant="outline">
                        <Star className="w-3 h-3 mr-1 fill-amber-400 text-amber-400" /> Top Pick
                      </Badge>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>
    </CompanyDashboardLayout>
  );
}