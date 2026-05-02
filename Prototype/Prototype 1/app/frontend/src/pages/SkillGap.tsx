import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Brain,
  BookOpen,
  Code,
  Wrench,
  ExternalLink,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Play,
  Clock,
  Award,
  Lightbulb,
  BarChart3,
  Zap,
  ArrowUpRight,
  Star,
  Calendar,
} from "lucide-react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { useState } from "react";

const radarData = [
  { skill: "DSA", required: 90, current: 72 },
  { skill: "OS", required: 80, current: 45 },
  { skill: "DBMS", required: 75, current: 40 },
  { skill: "CN", required: 70, current: 55 },
  { skill: "Projects", required: 85, current: 78 },
  { skill: "Communication", required: 80, current: 60 },
  { skill: "System Design", required: 75, current: 35 },
  { skill: "Web Dev", required: 70, current: 82 },
];

const gapAnalysis = radarData.map((d) => ({
  ...d,
  gap: d.required - d.current,
  status: d.current >= d.required ? "met" : d.current >= d.required * 0.7 ? "close" : "gap",
})).sort((a, b) => b.gap - a.gap);

const weeklyProgress = [
  { week: "W1", hours: 8, problems: 12 },
  { week: "W2", hours: 12, problems: 18 },
  { week: "W3", hours: 10, problems: 15 },
  { week: "W4", hours: 15, problems: 22 },
  { week: "W5", hours: 14, problems: 20 },
  { week: "W6", hours: 18, problems: 28 },
];

const detailedSkills = [
  {
    name: "Data Structures & Algorithms", current: 72, required: 90, category: "Core",
    subtopics: [
      { name: "Arrays & Strings", level: 85 },
      { name: "Trees & Graphs", level: 70 },
      { name: "Dynamic Programming", level: 55 },
      { name: "Sorting & Searching", level: 80 },
      { name: "Linked Lists", level: 75 },
      { name: "Stacks & Queues", level: 78 },
    ],
  },
  {
    name: "Operating Systems", current: 45, required: 80, category: "Core",
    subtopics: [
      { name: "Process Management", level: 50 },
      { name: "Memory Management", level: 35 },
      { name: "File Systems", level: 40 },
      { name: "CPU Scheduling", level: 55 },
      { name: "Deadlocks", level: 45 },
    ],
  },
  {
    name: "System Design", current: 35, required: 75, category: "Advanced",
    subtopics: [
      { name: "Load Balancing", level: 30 },
      { name: "Caching Strategies", level: 40 },
      { name: "Database Sharding", level: 25 },
      { name: "API Design", level: 50 },
      { name: "Microservices", level: 30 },
    ],
  },
];

const suggestedCourses = [
  { title: "System Design Fundamentals", provider: "Educative.io", duration: "4 weeks", skill: "System Design", priority: "high", rating: 4.8, enrolled: "12K+" },
  { title: "DBMS Complete Guide", provider: "GeeksforGeeks", duration: "3 weeks", skill: "DBMS", priority: "high", rating: 4.6, enrolled: "8K+" },
  { title: "Operating Systems Concepts", provider: "Neso Academy", duration: "3 weeks", skill: "OS", priority: "high", rating: 4.7, enrolled: "15K+" },
  { title: "Communication Masterclass", provider: "Coursera", duration: "2 weeks", skill: "Communication", priority: "medium", rating: 4.5, enrolled: "20K+" },
  { title: "Advanced DP Patterns", provider: "LeetCode Premium", duration: "2 weeks", skill: "DSA", priority: "medium", rating: 4.9, enrolled: "5K+" },
  { title: "Computer Networks Deep Dive", provider: "Udemy", duration: "3 weeks", skill: "CN", priority: "medium", rating: 4.4, enrolled: "10K+" },
];

const practiceProblems = [
  { title: "LRU Cache Implementation", difficulty: "Medium", topic: "System Design", platform: "LeetCode", timeEstimate: "45 min", acceptance: "42%" },
  { title: "Process Scheduling Simulator", difficulty: "Hard", topic: "OS", platform: "HackerRank", timeEstimate: "60 min", acceptance: "28%" },
  { title: "SQL Query Optimization", difficulty: "Medium", topic: "DBMS", platform: "StrataScratch", timeEstimate: "30 min", acceptance: "55%" },
  { title: "Binary Tree Traversals", difficulty: "Easy", topic: "DSA", platform: "LeetCode", timeEstimate: "20 min", acceptance: "72%" },
  { title: "Implement a Thread Pool", difficulty: "Hard", topic: "OS", platform: "HackerRank", timeEstimate: "75 min", acceptance: "22%" },
  { title: "Design a Rate Limiter", difficulty: "Medium", topic: "System Design", platform: "LeetCode", timeEstimate: "50 min", acceptance: "38%" },
  { title: "Longest Palindromic Substring", difficulty: "Medium", topic: "DSA", platform: "LeetCode", timeEstimate: "35 min", acceptance: "48%" },
  { title: "Database Normalization Quiz", difficulty: "Easy", topic: "DBMS", platform: "GeeksforGeeks", timeEstimate: "15 min", acceptance: "68%" },
];

const miniProjects = [
  { title: "Build a Mini Database Engine", skill: "DBMS", complexity: "Medium", estimatedTime: "2 weeks", description: "Create a simple database engine that supports basic CRUD operations, indexing, and SQL-like query parsing." },
  { title: "Design a URL Shortener System", skill: "System Design", complexity: "Medium", estimatedTime: "1 week", description: "Build a URL shortener with hash generation, redirection, analytics tracking, and rate limiting." },
  { title: "OS Process Scheduler Simulation", skill: "OS", complexity: "Hard", estimatedTime: "2 weeks", description: "Simulate FCFS, SJF, Round Robin, and Priority scheduling algorithms with visualization." },
  { title: "Real-time Chat Application", skill: "Web Dev", complexity: "Medium", estimatedTime: "1 week", description: "Build a WebSocket-based chat app with rooms, typing indicators, and message persistence." },
  { title: "Distributed Cache System", skill: "System Design", complexity: "Hard", estimatedTime: "3 weeks", description: "Implement a distributed caching system with LRU eviction, consistent hashing, and replication." },
];

const learningPath = [
  { week: "Week 1-2", focus: "System Design Basics", tasks: ["Complete Educative.io course", "Solve 5 design problems", "Build URL Shortener project"], color: "#8B5CF6" },
  { week: "Week 3-4", focus: "OS & DBMS Fundamentals", tasks: ["Complete OS course", "Practice scheduling algorithms", "Build Mini Database Engine"], color: "#FFB800" },
  { week: "Week 5-6", focus: "Advanced DSA", tasks: ["Master DP patterns", "Solve 30+ LeetCode problems", "Mock interview practice"], color: "#06D6A0" },
  { week: "Week 7-8", focus: "Communication & Review", tasks: ["Communication course", "Full mock interviews", "Resume update with new skills"], color: "#3B82F6" },
];

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-lg">
        <p className="text-xs text-gray-500">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-sm font-semibold text-gray-900">{p.name}: {p.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function SkillGapPage() {
  const [startedCourses, setStartedCourses] = useState<number[]>([]);
  const [solvedProblems, setSolvedProblems] = useState<number[]>([]);
  const [expandedSkill, setExpandedSkill] = useState<number | null>(null);

  const overallReadiness = Math.round(radarData.reduce((sum, d) => sum + (d.current / d.required) * 100, 0) / radarData.length);

  return (
    <DashboardLayout title="Skill Gap Analysis" subtitle="Compare your skills against target role requirements">
      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Overall Readiness", value: `${overallReadiness}%`, icon: Target, color: "#8B5CF6", change: "+5% this week" },
          { label: "Skills Met", value: `${gapAnalysis.filter((g) => g.status === "met").length}/${radarData.length}`, icon: CheckCircle, color: "#06D6A0", change: "2 skills mastered" },
          { label: "Study Hours", value: "77h", icon: Clock, color: "#FFB800", change: "+18h this week" },
          { label: "Problems Solved", value: "115", icon: Code, color: "#3B82F6", change: "+28 this week" },
        ].map((stat, i) => (
          <Card key={i} className="bg-white border-gray-100 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                <span className="text-xs text-emerald-500 flex items-center gap-0.5"><ArrowUpRight className="w-3 h-3" /></span>
              </div>
              <p className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Radar Chart */}
        <Card className="lg:col-span-2 bg-white border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <Brain className="w-4 h-4 text-[#8B5CF6]" /> Skill Radar — SDE Role
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={380}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#E5E7EB" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "#6B7280", fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "#9CA3AF", fontSize: 10 }} />
                <Radar name="Required" dataKey="required" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.1} strokeWidth={2} />
                <Radar name="Current" dataKey="current" stroke="#06D6A0" fill="#06D6A0" fillOpacity={0.15} strokeWidth={2} />
                <Legend wrapperStyle={{ color: "#6B7280", fontSize: 12 }} />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Gap Summary */}
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <Target className="w-4 h-4 text-[#FFB800]" /> Gap Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {gapAnalysis.map((item, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-900 font-medium">{item.skill}</span>
                  <div className="flex items-center gap-2">
                    {item.status === "met" ? (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                    ) : item.status === "close" ? (
                      <TrendingUp className="w-3.5 h-3.5 text-amber-500" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                    )}
                    <span className="text-xs text-gray-400">{item.current}/{item.required}</span>
                  </div>
                </div>
                <Progress value={(item.current / item.required) * 100} className="h-2 bg-gray-100" />
                {item.gap > 0 && <p className="text-xs text-red-500">Gap: {item.gap} points • ~{Math.ceil(item.gap / 5)} hours to close</p>}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Detailed Skill Breakdown */}
      <Card className="bg-white border-gray-100 shadow-sm mt-6">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#8B5CF6]" /> Detailed Skill Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {detailedSkills.map((skill, i) => (
              <div key={i}>
                <button
                  onClick={() => setExpandedSkill(expandedSkill === i ? null : i)}
                  className="w-full text-left p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-[#8B5CF6]/20 transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <h4 className="text-sm font-semibold text-gray-900">{skill.name}</h4>
                      <Badge variant="outline" className="border-gray-200 text-gray-400 text-xs">{skill.category}</Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold" style={{ color: skill.current >= skill.required ? "#06D6A0" : skill.current >= skill.required * 0.7 ? "#FFB800" : "#EF4444" }}>
                        {skill.current}/{skill.required}
                      </span>
                    </div>
                  </div>
                  <Progress value={(skill.current / skill.required) * 100} className="h-2 bg-gray-200" />
                </button>
                {expandedSkill === i && (
                  <div className="mt-2 ml-4 p-4 rounded-xl bg-white border border-gray-100 space-y-3">
                    <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Subtopic Breakdown</h5>
                    {skill.subtopics.map((sub, j) => (
                      <div key={j} className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">{sub.name}</span>
                          <span className="text-xs font-medium" style={{ color: sub.level >= 70 ? "#06D6A0" : sub.level >= 50 ? "#FFB800" : "#EF4444" }}>
                            {sub.level}%
                          </span>
                        </div>
                        <Progress value={sub.level} className="h-1.5 bg-gray-100" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Progress Chart + Learning Path */}
      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#06D6A0]" /> Weekly Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="week" tick={{ fill: "#9CA3AF", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#9CA3AF", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="hours" name="Study Hours" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="problems" name="Problems" fill="#06D6A0" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 8-Week Learning Path */}
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-[#FFB800]" /> 8-Week Learning Path
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {learningPath.map((phase, i) => (
              <div key={i} className="p-3 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors" style={{ borderLeftWidth: 3, borderLeftColor: phase.color }}>
                <div className="flex items-center gap-2 mb-2">
                  <Badge style={{ backgroundColor: `${phase.color}15`, color: phase.color, borderColor: `${phase.color}30` }} variant="outline" className="text-xs font-semibold">
                    {phase.week}
                  </Badge>
                  <h4 className="text-sm font-semibold text-gray-900">{phase.focus}</h4>
                </div>
                <ul className="space-y-1">
                  {phase.tasks.map((task, j) => (
                    <li key={j} className="flex items-center gap-2 text-xs text-gray-500">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: phase.color }} />
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Action Panel */}
      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        {/* Suggested Courses */}
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#8B5CF6]" /> Suggested Courses
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {suggestedCourses.map((course, i) => (
              <div key={i} className="p-3 rounded-xl bg-gray-50 border border-gray-100 hover:border-[#8B5CF6]/20 transition-colors space-y-2">
                <div className="flex items-start justify-between">
                  <h4 className="text-sm font-medium text-gray-900">{course.title}</h4>
                  <Badge variant="outline" className={`text-xs ${course.priority === "high" ? "border-red-200 text-red-500 bg-red-50" : "border-amber-200 text-amber-500 bg-amber-50"}`}>
                    {course.priority}
                  </Badge>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>{course.provider}</span>
                  <span>•</span>
                  <span>{course.duration}</span>
                  <span>•</span>
                  <span className="flex items-center gap-0.5"><Star className="w-3 h-3 text-amber-400 fill-amber-400" /> {course.rating}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="border-[#8B5CF6]/20 text-[#8B5CF6] bg-[#8B5CF6]/5 text-xs">{course.skill}</Badge>
                    <span className="text-xs text-gray-400">{course.enrolled} enrolled</span>
                  </div>
                  <Button
                    size="sm"
                    variant={startedCourses.includes(i) ? "default" : "outline"}
                    onClick={() => setStartedCourses((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i])}
                    className={startedCourses.includes(i)
                      ? "bg-emerald-500 hover:bg-emerald-600 text-white h-7 text-xs"
                      : "border-gray-200 text-gray-500 hover:text-[#8B5CF6] hover:border-[#8B5CF6]/30 h-7 text-xs !bg-transparent"
                    }
                  >
                    {startedCourses.includes(i) ? <><CheckCircle className="w-3 h-3 mr-1" /> Started</> : <><Play className="w-3 h-3 mr-1" /> Start</>}
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Practice Problems */}
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
                <Code className="w-4 h-4 text-[#06D6A0]" /> Practice Problems
              </CardTitle>
              <Badge variant="outline" className="border-emerald-200 text-emerald-500 bg-emerald-50 text-xs">
                {solvedProblems.length}/{practiceProblems.length}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {practiceProblems.map((problem, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl border transition-colors space-y-2 cursor-pointer ${
                  solvedProblems.includes(i) ? "bg-emerald-50 border-emerald-100" : "bg-gray-50 border-gray-100 hover:border-[#06D6A0]/20"
                }`}
                onClick={() => setSolvedProblems((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i])}
              >
                <div className="flex items-center gap-2">
                  {solvedProblems.includes(i) && <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />}
                  <h4 className={`text-sm font-medium ${solvedProblems.includes(i) ? "text-emerald-700 line-through" : "text-gray-900"}`}>
                    {problem.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="outline" className={`text-xs ${
                    problem.difficulty === "Easy" ? "border-emerald-200 text-emerald-500 bg-emerald-50"
                      : problem.difficulty === "Medium" ? "border-amber-200 text-amber-500 bg-amber-50"
                      : "border-red-200 text-red-500 bg-red-50"
                  }`}>
                    {problem.difficulty}
                  </Badge>
                  <Badge variant="outline" className="border-gray-200 text-gray-400 text-xs">{problem.topic}</Badge>
                  <span className="text-xs text-gray-400 flex items-center gap-0.5"><Clock className="w-3 h-3" /> {problem.timeEstimate}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span className="flex items-center gap-1"><ExternalLink className="w-3 h-3" /> {problem.platform}</span>
                  <span>Acceptance: {problem.acceptance}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Mini Projects */}
        <Card className="bg-white border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#FFB800]" /> Mini Projects
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {miniProjects.map((project, i) => (
              <div key={i} className="p-3 rounded-xl bg-gray-50 border border-gray-100 hover:border-[#FFB800]/20 transition-colors space-y-2">
                <h4 className="text-sm font-medium text-gray-900">{project.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{project.description}</p>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="outline" className="border-[#8B5CF6]/20 text-[#8B5CF6] bg-[#8B5CF6]/5 text-xs">{project.skill}</Badge>
                  <Badge variant="outline" className={`text-xs ${project.complexity === "Medium" ? "border-amber-200 text-amber-500 bg-amber-50" : "border-red-200 text-red-500 bg-red-50"}`}>
                    {project.complexity}
                  </Badge>
                  <span className="text-xs text-gray-400 flex items-center gap-0.5"><Calendar className="w-3 h-3" /> {project.estimatedTime}</span>
                </div>
              </div>
            ))}

            <Separator />

            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-[#FFB800]" /> Mock Tests
              </h4>
              {[
                { title: "DSA Mock Test — 50 Questions", time: "90 min", difficulty: "Mixed" },
                { title: "OS + DBMS Combined Test", time: "60 min", difficulty: "Medium" },
                { title: "System Design Case Study", time: "45 min", difficulty: "Hard" },
                { title: "Full Placement Mock", time: "120 min", difficulty: "Hard" },
              ].map((test, i) => (
                <div key={i} className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-600">{test.title}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="border-gray-200 text-gray-400 text-xs">{test.time}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}