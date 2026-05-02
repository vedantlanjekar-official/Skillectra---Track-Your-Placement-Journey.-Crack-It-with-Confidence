import CompanyDashboardLayout from "@/components/CompanyDashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Flame, TrendingUp, TrendingDown, AlertTriangle, Users, Target, BarChart3, Zap } from "lucide-react";

const skillDistribution = [
  { skill: "Python", count: 847, pct: 68, trend: "up", strength: "high" },
  { skill: "JavaScript", count: 723, pct: 58, trend: "up", strength: "high" },
  { skill: "React", count: 612, pct: 49, trend: "up", strength: "high" },
  { skill: "Java", count: 534, pct: 43, trend: "stable", strength: "medium" },
  { skill: "DSA", count: 498, pct: 40, trend: "up", strength: "medium" },
  { skill: "SQL", count: 456, pct: 37, trend: "stable", strength: "medium" },
  { skill: "Node.js", count: 389, pct: 31, trend: "up", strength: "medium" },
  { skill: "C++", count: 345, pct: 28, trend: "down", strength: "medium" },
  { skill: "Docker", count: 278, pct: 22, trend: "up", strength: "low" },
  { skill: "AWS", count: 234, pct: 19, trend: "up", strength: "low" },
  { skill: "TypeScript", count: 212, pct: 17, trend: "up", strength: "low" },
  { skill: "Machine Learning", count: 189, pct: 15, trend: "up", strength: "low" },
  { skill: "Kubernetes", count: 134, pct: 11, trend: "up", strength: "low" },
  { skill: "Go", count: 98, pct: 8, trend: "up", strength: "low" },
  { skill: "System Design", count: 87, pct: 7, trend: "stable", strength: "low" },
];

const gapAreas = [
  { skill: "System Design", gap: 93, impact: "Critical", desc: "Only 7% of candidates have system design skills" },
  { skill: "Go", gap: 92, impact: "High", desc: "Growing demand but limited talent pool" },
  { skill: "Kubernetes", gap: 89, impact: "High", desc: "DevOps skills severely lacking" },
  { skill: "Machine Learning", gap: 85, impact: "Medium", desc: "Increasing demand for ML engineers" },
  { skill: "TypeScript", gap: 83, impact: "Medium", desc: "Modern frontend requires TS proficiency" },
];

const strengthColors: Record<string, string> = {
  high: "#06D6A0", medium: "#F59E0B", low: "#EF4444",
};

const heatmapData = [
  { category: "Frontend", skills: [{ name: "React", level: 78 }, { name: "Vue", level: 32 }, { name: "Angular", level: 25 }, { name: "TypeScript", level: 45 }, { name: "CSS/Tailwind", level: 62 }] },
  { category: "Backend", skills: [{ name: "Node.js", level: 58 }, { name: "Python/Django", level: 65 }, { name: "Java/Spring", level: 48 }, { name: "Go", level: 15 }, { name: "Express", level: 52 }] },
  { category: "Data/ML", skills: [{ name: "SQL", level: 70 }, { name: "Python/ML", level: 42 }, { name: "TensorFlow", level: 28 }, { name: "Spark", level: 18 }, { name: "Tableau", level: 22 }] },
  { category: "DevOps", skills: [{ name: "Docker", level: 38 }, { name: "K8s", level: 15 }, { name: "AWS", level: 32 }, { name: "CI/CD", level: 28 }, { name: "Linux", level: 45 }] },
  { category: "Core CS", skills: [{ name: "DSA", level: 65 }, { name: "System Design", level: 12 }, { name: "OS", level: 35 }, { name: "DBMS", level: 55 }, { name: "Networks", level: 30 }] },
];

function getHeatColor(level: number): string {
  if (level >= 70) return "#06D6A0";
  if (level >= 50) return "#3B82F6";
  if (level >= 30) return "#F59E0B";
  if (level >= 15) return "#F97316";
  return "#EF4444";
}

export default function CompanySkills() {
  return (
    <CompanyDashboardLayout title="Skill Heatmap Analytics" subtitle="Identify talent clusters and skill gaps across your candidate pool">
      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Unique Skills Tracked", value: "42", icon: Flame, color: "#3B82F6" },
          { label: "Avg Skills/Candidate", value: "4.2", icon: Target, color: "#8B5CF6" },
          { label: "Top Skill Coverage", value: "68%", icon: BarChart3, color: "#06D6A0" },
          { label: "Critical Gaps", value: "5", icon: AlertTriangle, color: "#EF4444" },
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
        {/* Skill Heatmap Grid */}
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#EF4444]" /> Skill Heatmap
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {heatmapData.map((cat) => (
                <div key={cat.category}>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">{cat.category}</p>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((s) => (
                      <div
                        key={s.name}
                        className="px-3 py-2 rounded-lg text-white text-xs font-medium relative group cursor-default"
                        style={{ backgroundColor: getHeatColor(s.level), opacity: 0.7 + (s.level / 300) }}
                      >
                        {s.name}
                        <span className="ml-1 font-bold">{s.level}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4 mt-6 text-xs text-gray-400">
              <span className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-[#EF4444]" /> Low (&lt;15%)</span>
              <span className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-[#F97316]" /> 15-30%</span>
              <span className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-[#F59E0B]" /> 30-50%</span>
              <span className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-[#3B82F6]" /> 50-70%</span>
              <span className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-[#06D6A0]" /> High (&gt;70%)</span>
            </div>
          </CardContent>
        </Card>

        {/* Gap Areas */}
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#EF4444]" /> Critical Skill Gaps
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {gapAreas.map((g, i) => (
              <div key={i} className="p-4 rounded-xl bg-gray-50 border border-gray-100 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-900">{g.skill}</span>
                    <Badge variant="outline" className={`text-xs ${g.impact === "Critical" ? "border-red-200 text-red-500 bg-red-50" : g.impact === "High" ? "border-amber-200 text-amber-500 bg-amber-50" : "border-blue-200 text-blue-500 bg-blue-50"}`}>{g.impact}</Badge>
                  </div>
                  <span className="text-sm font-bold text-red-500">{g.gap}% gap</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-red-400" style={{ width: `${g.gap}%` }} />
                </div>
                <p className="text-xs text-gray-400">{g.desc}</p>
              </div>
            ))}
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
              <p className="text-sm font-medium text-blue-700">💡 Recommendation</p>
              <p className="text-xs text-blue-600 mt-1">Consider adjusting hiring criteria or providing training programs for System Design and DevOps skills to bridge critical gaps.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Skill Distribution */}
      <Card className="bg-white border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#3B82F6]" /> Skill Distribution Across Candidates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {skillDistribution.map((s) => (
              <div key={s.skill} className="flex items-center gap-4">
                <span className="text-sm font-medium text-gray-900 w-32 shrink-0">{s.skill}</span>
                <div className="flex-1 h-6 bg-gray-50 rounded-lg overflow-hidden relative">
                  <div
                    className="h-full rounded-lg transition-all duration-500 flex items-center pl-3"
                    style={{ width: `${s.pct}%`, backgroundColor: strengthColors[s.strength], minWidth: "50px" }}
                  >
                    <span className="text-xs font-bold text-white">{s.pct}%</span>
                  </div>
                </div>
                <span className="text-xs text-gray-400 w-16 text-right">{s.count} candidates</span>
                <span className="w-5">
                  {s.trend === "up" ? <TrendingUp className="w-4 h-4 text-emerald-500" /> : s.trend === "down" ? <TrendingDown className="w-4 h-4 text-red-500" /> : <span className="text-gray-300">—</span>}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </CompanyDashboardLayout>
  );
}