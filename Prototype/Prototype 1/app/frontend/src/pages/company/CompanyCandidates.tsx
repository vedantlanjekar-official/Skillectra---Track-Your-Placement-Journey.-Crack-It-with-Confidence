import CompanyDashboardLayout from "@/components/CompanyDashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  Search, Filter, CheckCircle, XCircle, Clock, ArrowUpDown,
  GraduationCap, Briefcase, Globe, Github, Linkedin, Mail, Phone,
  MapPin, Award, BookOpen, Code, FolderGit2, Star, ExternalLink,
  Calendar, MessageSquare, Target,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Project {
  name: string;
  description: string;
  tech: string[];
  link?: string;
}

interface Experience {
  company: string;
  role: string;
  duration: string;
  highlights: string[];
}

interface Education {
  institution: string;
  degree: string;
  year: string;
  gpa: string;
}

interface Candidate {
  id: number; name: string; college: string; branch: string; year: string; experience: string;
  atsScore: number; skillMatch: number; projectScore: number; commScore: number; techReadiness: number;
  skills: string[]; appliedFor: string; status: string; avatar: string;
  email: string; phone: string; location: string; linkedin: string; github: string; portfolio: string;
  bio: string; education: Education[]; workExperience: Experience[]; projects: Project[];
  certifications: string[]; languages: string[]; interests: string[];
  appliedDate: string; lastActive: string; resumeScore: number;
}

const candidates: Candidate[] = [
  {
    id: 1, name: "Rahul Verma", college: "IIT Delhi", branch: "CSE", year: "4th Year", experience: "2 internships",
    atsScore: 92, skillMatch: 94, projectScore: 88, commScore: 85, techReadiness: 90,
    skills: ["Python", "ML", "TensorFlow", "DSA", "PyTorch", "Scikit-learn", "SQL", "Git"],
    appliedFor: "ML Research Intern", status: "Shortlisted", avatar: "RV",
    email: "rahul.verma@iitd.ac.in", phone: "+91-9876543210", location: "New Delhi, India",
    linkedin: "linkedin.com/in/rahulverma", github: "github.com/rahulverma", portfolio: "rahulverma.dev",
    bio: "Passionate ML researcher with 2 published papers in NeurIPS workshops. Strong foundation in deep learning, NLP, and computer vision. Built production ML pipelines serving 100K+ users.",
    education: [
      { institution: "IIT Delhi", degree: "B.Tech Computer Science & Engineering", year: "2022 - 2026", gpa: "9.2/10" },
      { institution: "DPS RK Puram", degree: "CBSE Class XII", year: "2022", gpa: "96.4%" },
    ],
    workExperience: [
      { company: "Google Research", role: "ML Research Intern", duration: "May 2025 - Aug 2025", highlights: ["Developed novel attention mechanism improving BERT performance by 3%", "Published findings at NeurIPS 2025 workshop", "Collaborated with 5-person research team"] },
      { company: "Amazon", role: "SDE Intern", duration: "May 2024 - Jul 2024", highlights: ["Built recommendation engine serving 1M+ daily users", "Reduced model inference latency by 40%", "Implemented A/B testing framework for ML models"] },
    ],
    projects: [
      { name: "NeuralSearch", description: "Semantic search engine using transformer embeddings for academic papers. Indexes 500K+ papers with sub-second retrieval.", tech: ["Python", "FAISS", "Transformers", "FastAPI"], link: "github.com/rahulverma/neuralsearch" },
      { name: "VisionAssist", description: "Real-time object detection app for visually impaired users using YOLOv8 and text-to-speech.", tech: ["Python", "YOLOv8", "React Native", "TTS"], link: "github.com/rahulverma/visionassist" },
      { name: "StockPredictor", description: "LSTM-based stock price prediction with 87% directional accuracy on NIFTY50.", tech: ["Python", "TensorFlow", "Pandas", "Streamlit"] },
    ],
    certifications: ["AWS Machine Learning Specialty", "DeepLearning.AI TensorFlow Developer", "Google Cloud Professional ML Engineer"],
    languages: ["English (Fluent)", "Hindi (Native)", "French (Basic)"],
    interests: ["Open Source", "Competitive Programming", "Research Papers", "Chess"],
    appliedDate: "Feb 28, 2026", lastActive: "2 hours ago", resumeScore: 92,
  },
  {
    id: 2, name: "Priya Sharma", college: "IIT Bombay", branch: "CSE", year: "3rd Year", experience: "1 internship",
    atsScore: 88, skillMatch: 92, projectScore: 90, commScore: 88, techReadiness: 87,
    skills: ["React", "Node.js", "AWS", "TypeScript", "PostgreSQL", "Docker", "GraphQL", "Redis"],
    appliedFor: "SDE Intern", status: "Interview", avatar: "PS",
    email: "priya.sharma@iitb.ac.in", phone: "+91-9876543211", location: "Mumbai, India",
    linkedin: "linkedin.com/in/priyasharma", github: "github.com/priyasharma", portfolio: "priyasharma.dev",
    bio: "Full-stack developer passionate about building scalable web applications. Open source contributor with 500+ GitHub contributions. Led a team of 4 in building a campus-wide event management platform.",
    education: [
      { institution: "IIT Bombay", degree: "B.Tech Computer Science & Engineering", year: "2023 - 2027", gpa: "9.0/10" },
    ],
    workExperience: [
      { company: "Microsoft", role: "SDE Intern", duration: "May 2025 - Aug 2025", highlights: ["Built real-time collaboration features for Teams", "Implemented WebSocket-based messaging with 99.9% uptime", "Reduced page load time by 35% through code splitting"] },
    ],
    projects: [
      { name: "CampusConnect", description: "Full-stack event management platform for IIT Bombay with 5000+ active users. Features real-time notifications, ticketing, and analytics.", tech: ["React", "Node.js", "PostgreSQL", "Redis"], link: "github.com/priyasharma/campusconnect" },
      { name: "CodeReview AI", description: "AI-powered code review tool that provides automated suggestions using GPT-4 API.", tech: ["TypeScript", "Next.js", "OpenAI API", "Prisma"], link: "github.com/priyasharma/codereview-ai" },
    ],
    certifications: ["AWS Solutions Architect Associate", "Meta Frontend Developer Professional"],
    languages: ["English (Fluent)", "Hindi (Native)", "Marathi (Conversational)"],
    interests: ["Open Source", "UI/UX Design", "Hackathons", "Blogging"],
    appliedDate: "Mar 1, 2026", lastActive: "5 hours ago", resumeScore: 88,
  },
  {
    id: 3, name: "Karthik Nair", college: "NIT Trichy", branch: "IT", year: "4th Year", experience: "3 internships",
    atsScore: 85, skillMatch: 90, projectScore: 82, commScore: 90, techReadiness: 86,
    skills: ["Java", "Spring", "Docker", "Kubernetes", "Kafka", "MySQL", "MongoDB", "Jenkins"],
    appliedFor: "Backend Intern", status: "Applied", avatar: "KN",
    email: "karthik.nair@nitt.edu", phone: "+91-9876543212", location: "Chennai, India",
    linkedin: "linkedin.com/in/karthiknair", github: "github.com/karthiknair", portfolio: "karthiknair.dev",
    bio: "Backend engineer with strong experience in microservices architecture and distributed systems. 3 internships across fintech and e-commerce. Passionate about system design and performance optimization.",
    education: [
      { institution: "NIT Trichy", degree: "B.Tech Information Technology", year: "2022 - 2026", gpa: "8.8/10" },
    ],
    workExperience: [
      { company: "Razorpay", role: "Backend Intern", duration: "Jan 2025 - Apr 2025", highlights: ["Designed payment reconciliation microservice handling ₹10Cr+ daily", "Implemented event-driven architecture using Kafka", "Achieved 99.99% uptime for critical payment services"] },
      { company: "Flipkart", role: "SDE Intern", duration: "May 2024 - Jul 2024", highlights: ["Built inventory management API serving 50K RPM", "Optimized database queries reducing latency by 60%"] },
      { company: "Zoho", role: "Junior Developer", duration: "Jun 2023 - Aug 2023", highlights: ["Developed REST APIs for CRM module", "Wrote comprehensive unit tests achieving 90% coverage"] },
    ],
    projects: [
      { name: "MicroPay", description: "Microservices-based payment gateway with support for UPI, cards, and wallets.", tech: ["Java", "Spring Boot", "Kafka", "PostgreSQL"], link: "github.com/karthiknair/micropay" },
      { name: "DistCache", description: "Distributed caching system inspired by Redis, supporting key-value operations with replication.", tech: ["Java", "Netty", "Raft Consensus"] },
    ],
    certifications: ["Oracle Certified Java Professional", "Kubernetes Administrator (CKA)", "AWS Developer Associate"],
    languages: ["English (Fluent)", "Hindi (Fluent)", "Tamil (Native)", "Malayalam (Native)"],
    interests: ["System Design", "Open Source", "Cricket", "Technical Writing"],
    appliedDate: "Mar 3, 2026", lastActive: "1 day ago", resumeScore: 85,
  },
  {
    id: 4, name: "Ananya Singh", college: "BITS Pilani", branch: "CSE", year: "3rd Year", experience: "1 internship",
    atsScore: 82, skillMatch: 88, projectScore: 86, commScore: 82, techReadiness: 84,
    skills: ["Python", "SQL", "Tableau", "Spark", "Pandas", "R", "Power BI", "Excel"],
    appliedFor: "Data Analyst Intern", status: "Shortlisted", avatar: "AS",
    email: "ananya.singh@pilani.bits.ac.in", phone: "+91-9876543213", location: "Pilani, India",
    linkedin: "linkedin.com/in/ananyasingh", github: "github.com/ananyasingh", portfolio: "",
    bio: "Data enthusiast with a knack for turning raw data into actionable insights. Experience in building ETL pipelines and interactive dashboards. Strong statistical foundation.",
    education: [
      { institution: "BITS Pilani", degree: "B.E. Computer Science", year: "2023 - 2027", gpa: "8.5/10" },
    ],
    workExperience: [
      { company: "Zomato", role: "Data Analyst Intern", duration: "May 2025 - Aug 2025", highlights: ["Built real-time analytics dashboard for delivery operations", "Reduced data pipeline processing time by 45%", "Analyzed customer behavior patterns across 50M+ orders"] },
    ],
    projects: [
      { name: "InsightBoard", description: "Interactive business intelligence dashboard with natural language querying.", tech: ["Python", "Streamlit", "SQL", "OpenAI API"] },
      { name: "COVID Tracker", description: "Real-time COVID-19 data visualization and prediction model for Indian states.", tech: ["Python", "Pandas", "Plotly", "ARIMA"] },
    ],
    certifications: ["Google Data Analytics Professional", "Tableau Desktop Specialist"],
    languages: ["English (Fluent)", "Hindi (Native)"],
    interests: ["Data Visualization", "Statistics", "Photography", "Yoga"],
    appliedDate: "Mar 2, 2026", lastActive: "3 hours ago", resumeScore: 82,
  },
  {
    id: 5, name: "Sneha Patel", college: "IIIT Hyderabad", branch: "ECE", year: "4th Year", experience: "2 internships",
    atsScore: 78, skillMatch: 82, projectScore: 80, commScore: 86, techReadiness: 80,
    skills: ["C++", "Embedded", "IoT", "Python", "RTOS", "ARM", "MQTT", "Verilog"],
    appliedFor: "Platform Intern", status: "Applied", avatar: "SP",
    email: "sneha.patel@iiith.ac.in", phone: "+91-9876543214", location: "Hyderabad, India",
    linkedin: "linkedin.com/in/snehapatel", github: "github.com/snehapatel", portfolio: "",
    bio: "Embedded systems engineer with experience in IoT platforms and real-time systems. Passionate about bridging hardware and software.",
    education: [
      { institution: "IIIT Hyderabad", degree: "B.Tech Electronics & Communication", year: "2022 - 2026", gpa: "8.3/10" },
    ],
    workExperience: [
      { company: "Bosch", role: "Embedded Intern", duration: "May 2025 - Jul 2025", highlights: ["Developed firmware for automotive sensor modules", "Implemented OTA update mechanism for ECUs"] },
      { company: "TCS Research", role: "IoT Intern", duration: "Jun 2024 - Aug 2024", highlights: ["Built smart agriculture monitoring system", "Designed MQTT-based communication protocol"] },
    ],
    projects: [
      { name: "SmartFarm", description: "IoT-based precision agriculture system with automated irrigation and crop health monitoring.", tech: ["C++", "ESP32", "MQTT", "Python"] },
    ],
    certifications: ["ARM Cortex-M Certified Developer"],
    languages: ["English (Fluent)", "Hindi (Native)", "Gujarati (Native)"],
    interests: ["Robotics", "3D Printing", "Gardening"],
    appliedDate: "Mar 4, 2026", lastActive: "6 hours ago", resumeScore: 78,
  },
  {
    id: 6, name: "Arjun Reddy", college: "IIT Madras", branch: "CSE", year: "4th Year", experience: "2 internships",
    atsScore: 90, skillMatch: 86, projectScore: 92, commScore: 84, techReadiness: 88,
    skills: ["Go", "Docker", "K8s", "gRPC", "Terraform", "Prometheus", "Linux", "Rust"],
    appliedFor: "SDE Intern", status: "Interview", avatar: "AR",
    email: "arjun.reddy@iitm.ac.in", phone: "+91-9876543215", location: "Chennai, India",
    linkedin: "linkedin.com/in/arjunreddy", github: "github.com/arjunreddy", portfolio: "arjunreddy.dev",
    bio: "Platform engineer obsessed with infrastructure, observability, and developer experience. Built internal developer platforms used by 200+ engineers. Active open source contributor to CNCF projects.",
    education: [
      { institution: "IIT Madras", degree: "B.Tech Computer Science & Engineering", year: "2022 - 2026", gpa: "9.1/10" },
    ],
    workExperience: [
      { company: "Uber", role: "Platform Intern", duration: "May 2025 - Aug 2025", highlights: ["Built service mesh observability dashboard", "Reduced deployment time by 50% with custom CI/CD pipeline", "Contributed to internal Kubernetes operator"] },
      { company: "Hasura", role: "Backend Intern", duration: "Jun 2024 - Aug 2024", highlights: ["Implemented GraphQL subscriptions engine in Go", "Optimized query planning reducing response time by 30%"] },
    ],
    projects: [
      { name: "KubeWatch", description: "Real-time Kubernetes cluster monitoring with anomaly detection and auto-remediation.", tech: ["Go", "Prometheus", "Grafana", "K8s Operator SDK"], link: "github.com/arjunreddy/kubewatch" },
      { name: "RustDB", description: "Lightweight embedded database written in Rust with B-tree indexing and WAL.", tech: ["Rust", "Tokio", "Serde"] },
    ],
    certifications: ["Certified Kubernetes Administrator (CKA)", "HashiCorp Terraform Associate", "Linux Foundation Certified System Administrator"],
    languages: ["English (Fluent)", "Hindi (Fluent)", "Telugu (Native)"],
    interests: ["Open Source", "Systems Programming", "Running", "Philosophy"],
    appliedDate: "Mar 1, 2026", lastActive: "30 min ago", resumeScore: 90,
  },
  {
    id: 7, name: "Meera Joshi", college: "VIT Vellore", branch: "CSE", year: "3rd Year", experience: "0 internships",
    atsScore: 72, skillMatch: 76, projectScore: 78, commScore: 80, techReadiness: 74,
    skills: ["JavaScript", "React", "CSS", "HTML", "Figma", "Tailwind", "Next.js"],
    appliedFor: "Frontend Intern", status: "Applied", avatar: "MJ",
    email: "meera.joshi@vit.ac.in", phone: "+91-9876543216", location: "Vellore, India",
    linkedin: "linkedin.com/in/meerajoshi", github: "github.com/meerajoshi", portfolio: "meerajoshi.design",
    bio: "Frontend developer and UI/UX enthusiast. Self-taught designer who loves creating beautiful, accessible web experiences. Active in college tech community.",
    education: [
      { institution: "VIT Vellore", degree: "B.Tech Computer Science & Engineering", year: "2023 - 2027", gpa: "8.0/10" },
    ],
    workExperience: [],
    projects: [
      { name: "DesignSystem", description: "Open-source React component library with 30+ accessible components and Storybook documentation.", tech: ["React", "TypeScript", "Tailwind", "Storybook"], link: "github.com/meerajoshi/designsystem" },
      { name: "WeatherApp", description: "Beautiful weather application with location-based forecasts and animated weather icons.", tech: ["Next.js", "OpenWeather API", "Framer Motion"] },
    ],
    certifications: ["Google UX Design Professional Certificate"],
    languages: ["English (Fluent)", "Hindi (Native)", "Kannada (Conversational)"],
    interests: ["UI/UX Design", "Illustration", "Photography", "Hackathons"],
    appliedDate: "Mar 5, 2026", lastActive: "1 hour ago", resumeScore: 72,
  },
  {
    id: 8, name: "Vikram Das", college: "NIT Warangal", branch: "IT", year: "4th Year", experience: "1 internship",
    atsScore: 80, skillMatch: 84, projectScore: 76, commScore: 78, techReadiness: 80,
    skills: ["Python", "Django", "PostgreSQL", "Redis", "Celery", "Docker", "Nginx"],
    appliedFor: "Backend Intern", status: "Rejected", avatar: "VD",
    email: "vikram.das@nitw.ac.in", phone: "+91-9876543217", location: "Warangal, India",
    linkedin: "linkedin.com/in/vikramdas", github: "github.com/vikramdas", portfolio: "",
    bio: "Backend developer specializing in Python/Django ecosystem. Experience building REST APIs and background task processing systems.",
    education: [
      { institution: "NIT Warangal", degree: "B.Tech Information Technology", year: "2022 - 2026", gpa: "8.2/10" },
    ],
    workExperience: [
      { company: "Swiggy", role: "Backend Intern", duration: "May 2025 - Jul 2025", highlights: ["Built order tracking microservice", "Implemented Celery-based async task processing", "Wrote API documentation for 20+ endpoints"] },
    ],
    projects: [
      { name: "TaskFlow", description: "Project management tool with Kanban boards, time tracking, and team collaboration.", tech: ["Django", "PostgreSQL", "Redis", "React"] },
    ],
    certifications: ["Django Developer Certificate"],
    languages: ["English (Fluent)", "Hindi (Native)", "Bengali (Native)"],
    interests: ["Backend Architecture", "DevOps", "Gaming", "Music"],
    appliedDate: "Feb 25, 2026", lastActive: "3 days ago", resumeScore: 80,
  },
];

const statusColors: Record<string, string> = {
  Applied: "border-blue-200 text-blue-500 bg-blue-50",
  Shortlisted: "border-emerald-200 text-emerald-500 bg-emerald-50",
  Interview: "border-amber-200 text-amber-500 bg-amber-50",
  Rejected: "border-red-200 text-red-500 bg-red-50",
  Selected: "border-purple-200 text-purple-500 bg-purple-50",
};

function ScoreBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-gray-500">{label}</span>
        <span className="font-bold" style={{ color }}>{value}%</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${value}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

export default function CompanyCandidates() {
  const [search, setSearch] = useState("");
  const [branchFilter, setBranchFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expFilter, setExpFilter] = useState("all");
  const [selected, setSelected] = useState<Candidate | null>(null);
  const [sortBy, setSortBy] = useState<"skillMatch" | "atsScore" | "techReadiness">("skillMatch");

  const filtered = candidates
    .filter((c) => {
      if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()))) return false;
      if (branchFilter !== "all" && c.branch !== branchFilter) return false;
      if (statusFilter !== "all" && c.status !== statusFilter) return false;
      if (expFilter === "0" && c.experience !== "0 internships") return false;
      if (expFilter === "1" && c.experience !== "1 internship") return false;
      if (expFilter === "2+" && !c.experience.startsWith("2") && !c.experience.startsWith("3")) return false;
      return true;
    })
    .sort((a, b) => b[sortBy] - a[sortBy]);

  const handleStatusChange = (status: string) => {
    if (selected) {
      toast.success(`${selected.name} marked as ${status}`);
    }
  };

  return (
    <CompanyDashboardLayout title="Candidate Intelligence" subtitle="Deep profile analytics of all applicants">
      {/* Filters */}
      <Card className="bg-white border-gray-100 shadow-sm mb-6">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-end gap-4">
            <div className="flex items-center gap-2 text-gray-900 font-semibold shrink-0">
              <Filter className="w-4 h-4 text-[#3B82F6]" /> Filters
            </div>
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input placeholder="Search by name or skill..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-gray-50 border-gray-200 text-gray-900 pl-9 text-sm" />
              </div>
            </div>
            <Select value={branchFilter} onValueChange={setBranchFilter}>
              <SelectTrigger className="w-[130px] bg-gray-50 border-gray-200 text-sm"><SelectValue placeholder="Branch" /></SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="all">All Branches</SelectItem>
                <SelectItem value="CSE">CSE</SelectItem>
                <SelectItem value="IT">IT</SelectItem>
                <SelectItem value="ECE">ECE</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[130px] bg-gray-50 border-gray-200 text-sm"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Applied">Applied</SelectItem>
                <SelectItem value="Shortlisted">Shortlisted</SelectItem>
                <SelectItem value="Interview">Interview</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
            <Select value={expFilter} onValueChange={setExpFilter}>
              <SelectTrigger className="w-[140px] bg-gray-50 border-gray-200 text-sm"><SelectValue placeholder="Experience" /></SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="0">No Experience</SelectItem>
                <SelectItem value="1">1 Internship</SelectItem>
                <SelectItem value="2+">2+ Internships</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as typeof sortBy)}>
              <SelectTrigger className="w-[150px] bg-gray-50 border-gray-200 text-sm"><ArrowUpDown className="w-3 h-3 mr-1" /><SelectValue /></SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="skillMatch">Skill Match</SelectItem>
                <SelectItem value="atsScore">ATS Score</SelectItem>
                <SelectItem value="techReadiness">Tech Readiness</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <p className="text-sm text-gray-400 mb-4">{filtered.length} candidates found</p>

      {/* Candidate Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((c) => (
          <Card key={c.id} className="bg-white border-gray-100 shadow-sm hover:shadow-lg transition-all cursor-pointer group" onClick={() => setSelected(c)}>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-sm font-bold text-white shrink-0">{c.avatar}</div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate group-hover:text-[#3B82F6] transition-colors">{c.name}</p>
                  <p className="text-xs text-gray-400">{c.college} • {c.branch}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Badge variant="outline" className={`text-xs ${statusColors[c.status]}`}>{c.status}</Badge>
                <span className="text-xs text-gray-400">{c.appliedFor}</span>
              </div>
              <div className="space-y-2">
                <ScoreBar label="Skill Match" value={c.skillMatch} color="#3B82F6" />
                <ScoreBar label="ATS Score" value={c.atsScore} color="#8B5CF6" />
                <ScoreBar label="Tech Readiness" value={c.techReadiness} color="#06D6A0" />
              </div>
              <div className="flex flex-wrap gap-1">
                {c.skills.slice(0, 3).map((s) => (
                  <Badge key={s} variant="outline" className="text-xs border-gray-200 text-gray-500">{s}</Badge>
                ))}
                {c.skills.length > 3 && <Badge variant="outline" className="text-xs border-gray-200 text-gray-400">+{c.skills.length - 3}</Badge>}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Candidate Dialog */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-xl font-bold text-white shrink-0">{selected.avatar}</div>
                  <div className="flex-1">
                    <DialogTitle className="text-xl font-bold text-gray-900">{selected.name}</DialogTitle>
                    <p className="text-sm text-gray-500 mt-0.5">{selected.college} • {selected.branch} • {selected.year}</p>
                    <div className="flex flex-wrap items-center gap-3 mt-2">
                      <Badge variant="outline" className={`${statusColors[selected.status]}`}>{selected.status}</Badge>
                      <span className="text-xs text-gray-400 flex items-center gap-1"><Calendar className="w-3 h-3" /> Applied: {selected.appliedDate}</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" /> Active: {selected.lastActive}</span>
                    </div>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Bio */}
                <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">{selected.bio}</p>

                {/* Contact Info */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><Mail className="w-4 h-4 text-[#3B82F6]" /> Contact Information</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-gray-50 border border-gray-100">
                      <Mail className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-xs text-gray-600 truncate">{selected.email}</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-gray-50 border border-gray-100">
                      <Phone className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-xs text-gray-600">{selected.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-gray-50 border border-gray-100">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-xs text-gray-600">{selected.location}</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-gray-50 border border-gray-100">
                      <Linkedin className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-xs text-blue-500 truncate">{selected.linkedin}</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-gray-50 border border-gray-100">
                      <Github className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-xs text-gray-600 truncate">{selected.github}</span>
                    </div>
                    {selected.portfolio && (
                      <div className="flex items-center gap-2 p-2.5 rounded-lg bg-gray-50 border border-gray-100">
                        <Globe className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-xs text-blue-500 truncate">{selected.portfolio}</span>
                      </div>
                    )}
                  </div>
                </div>

                <Separator />

                {/* Performance Scores */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><Target className="w-4 h-4 text-[#8B5CF6]" /> Performance Scores</h4>
                  <div className="grid md:grid-cols-2 gap-x-6 gap-y-3">
                    <ScoreBar label="Resume ATS Score" value={selected.atsScore} color="#8B5CF6" />
                    <ScoreBar label="Skill Match %" value={selected.skillMatch} color="#3B82F6" />
                    <ScoreBar label="Project Quality Score" value={selected.projectScore} color="#F59E0B" />
                    <ScoreBar label="Communication Score" value={selected.commScore} color="#06D6A0" />
                    <ScoreBar label="Technical Readiness" value={selected.techReadiness} color="#EF4444" />
                    <ScoreBar label="Resume Score" value={selected.resumeScore} color="#06B6D4" />
                  </div>
                </div>

                <Separator />

                {/* Skills */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><Code className="w-4 h-4 text-[#3B82F6]" /> Technical Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.skills.map((s) => (
                      <Badge key={s} variant="outline" className="border-[#3B82F6]/20 text-[#3B82F6] bg-[#3B82F6]/5">{s}</Badge>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Education */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><GraduationCap className="w-4 h-4 text-[#8B5CF6]" /> Education</h4>
                  <div className="space-y-3">
                    {selected.education.map((edu, i) => (
                      <div key={i} className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold text-gray-900">{edu.institution}</p>
                          <Badge variant="outline" className="text-xs border-emerald-200 text-emerald-500 bg-emerald-50">GPA: {edu.gpa}</Badge>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">{edu.degree}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{edu.year}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Work Experience */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><Briefcase className="w-4 h-4 text-[#F59E0B]" /> Work Experience</h4>
                  {selected.workExperience.length === 0 ? (
                    <p className="text-xs text-gray-400 italic">No prior work experience</p>
                  ) : (
                    <div className="space-y-3">
                      {selected.workExperience.map((exp, i) => (
                        <div key={i} className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-sm font-semibold text-gray-900">{exp.role}</p>
                            <span className="text-xs text-gray-400">{exp.duration}</span>
                          </div>
                          <p className="text-xs text-[#3B82F6] font-medium mb-2">{exp.company}</p>
                          <ul className="space-y-1">
                            {exp.highlights.map((h, j) => (
                              <li key={j} className="flex items-start gap-2 text-xs text-gray-600">
                                <CheckCircle className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" />
                                {h}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Separator />

                {/* Projects */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><FolderGit2 className="w-4 h-4 text-[#06D6A0]" /> Projects</h4>
                  <div className="space-y-3">
                    {selected.projects.map((proj, i) => (
                      <div key={i} className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-sm font-semibold text-gray-900">{proj.name}</p>
                          {proj.link && (
                            <a href={`https://${proj.link}`} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-500 flex items-center gap-1 hover:underline">
                              <ExternalLink className="w-3 h-3" /> View
                            </a>
                          )}
                        </div>
                        <p className="text-xs text-gray-600 mb-2">{proj.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {proj.tech.map((t) => (
                            <Badge key={t} variant="outline" className="text-xs border-gray-200 text-gray-500">{t}</Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Certifications & Languages */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><Award className="w-4 h-4 text-[#F59E0B]" /> Certifications</h4>
                    <div className="space-y-2">
                      {selected.certifications.map((cert, i) => (
                        <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-amber-50 border border-amber-100">
                          <Star className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span className="text-xs text-gray-700">{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><BookOpen className="w-4 h-4 text-[#06B6D4]" /> Languages & Interests</h4>
                    <div className="space-y-2 mb-3">
                      {selected.languages.map((lang, i) => (
                        <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-cyan-50 border border-cyan-100">
                          <MessageSquare className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                          <span className="text-xs text-gray-700">{lang}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selected.interests.map((int, i) => (
                        <Badge key={i} variant="outline" className="text-xs border-purple-200 text-purple-500 bg-purple-50">{int}</Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" className="bg-[#06D6A0] hover:bg-[#05C495] text-white" onClick={() => handleStatusChange("Shortlisted")}><CheckCircle className="w-4 h-4 mr-1" /> Shortlist</Button>
                  <Button size="sm" variant="outline" className="border-amber-200 text-amber-500 hover:bg-amber-50 !bg-transparent" onClick={() => handleStatusChange("Interview")}><Clock className="w-4 h-4 mr-1" /> Schedule Interview</Button>
                  <Button size="sm" variant="outline" className="border-purple-200 text-purple-500 hover:bg-purple-50 !bg-transparent" onClick={() => handleStatusChange("Selected")}><Star className="w-4 h-4 mr-1" /> Select</Button>
                  <Button size="sm" variant="outline" className="border-red-200 text-red-500 hover:bg-red-50 !bg-transparent" onClick={() => handleStatusChange("Rejected")}><XCircle className="w-4 h-4 mr-1" /> Reject</Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </CompanyDashboardLayout>
  );
}