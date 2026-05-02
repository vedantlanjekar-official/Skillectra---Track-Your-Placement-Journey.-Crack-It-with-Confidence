import CompanyDashboardLayout from "@/components/CompanyDashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Briefcase, Plus, MapPin, DollarSign, Clock, Users, Calendar,
  CheckCircle, XCircle, Star, Building2, Target, TrendingUp,
  BookOpen, Award, Globe, Zap, BarChart3, GraduationCap, Code,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Applicant {
  name: string; avatar: string; college: string; match: number; status: string;
  branch: string; skills: string[]; atsScore: number;
}

interface JobListing {
  id: number; title: string; type: string; location: string; stipend: string; duration: string;
  skills: string[]; description: string; openings: number; deadline: string; status: string;
  applicants: Applicant[];
  department: string; teamSize: string; startDate: string; experienceLevel: string;
  responsibilities: string[]; requirements: string[]; niceToHave: string[]; perks: string[];
  aboutTeam: string; hiringProcess: string[]; postedDate: string; views: number;
}

const initialJobs: JobListing[] = [
  {
    id: 1, title: "Software Engineering Intern", type: "Onsite", location: "Bangalore", stipend: "₹80,000/mo", duration: "3 months",
    skills: ["Python", "DSA", "System Design", "Git", "Linux"], description: "Join our core engineering team to work on large-scale distributed systems that serve billions of users worldwide. You'll collaborate with world-class engineers on projects that directly impact millions of people. This is a unique opportunity to gain hands-on experience with cutting-edge technology at scale.",
    openings: 15, deadline: "Mar 30, 2026", status: "Active",
    department: "Core Engineering", teamSize: "8-12 engineers", startDate: "Jun 1, 2026", experienceLevel: "0-2 internships",
    responsibilities: [
      "Design and implement scalable backend services handling millions of requests",
      "Write clean, efficient, and well-documented production code",
      "Participate in code reviews, design discussions, and architecture decisions",
      "Collaborate with cross-functional teams including product, design, and data science",
      "Debug and resolve complex technical issues in distributed systems",
      "Contribute to improving engineering processes and best practices",
    ],
    requirements: [
      "Currently pursuing B.Tech/M.Tech in CS, IT, or related field",
      "Strong knowledge of data structures and algorithms",
      "Proficiency in at least one programming language (Python, Java, C++)",
      "Understanding of system design principles and distributed systems",
      "Familiarity with version control (Git) and Linux environment",
      "Strong problem-solving and analytical skills",
    ],
    niceToHave: [
      "Experience with cloud platforms (AWS, GCP, Azure)",
      "Contributions to open source projects",
      "Competitive programming experience (Codeforces, LeetCode)",
      "Previous internship experience at a tech company",
    ],
    perks: [
      "₹80,000/month stipend + performance bonus",
      "Free meals, snacks, and beverages",
      "Gym and wellness membership",
      "Learning & development stipend (₹15,000)",
      "Return offer opportunity for top performers",
      "Mentorship from senior engineers",
      "Company swag and merchandise",
      "Team outings and social events",
    ],
    aboutTeam: "The Core Engineering team builds and maintains the foundational infrastructure that powers all our products. We work on distributed systems, databases, caching layers, and API gateways. Our team values clean code, thorough testing, and collaborative problem-solving. We follow agile methodologies with 2-week sprints.",
    hiringProcess: ["Online Assessment (DSA + MCQs)", "Technical Interview Round 1 (45 min)", "Technical Interview Round 2 (45 min)", "System Design Discussion (30 min)", "HR Round (20 min)"],
    postedDate: "Feb 15, 2026", views: 2847,
    applicants: [
      { name: "Rahul Verma", avatar: "RV", college: "IIT Delhi", match: 94, status: "Shortlisted", branch: "CSE", skills: ["Python", "DSA", "ML"], atsScore: 92 },
      { name: "Priya Sharma", avatar: "PS", college: "IIT Bombay", match: 92, status: "Interview", branch: "CSE", skills: ["React", "Node.js", "AWS"], atsScore: 88 },
      { name: "Meera Joshi", avatar: "MJ", college: "VIT Vellore", match: 76, status: "Applied", branch: "CSE", skills: ["JavaScript", "React", "CSS"], atsScore: 72 },
      { name: "Vikram Das", avatar: "VD", college: "NIT Warangal", match: 84, status: "Applied", branch: "IT", skills: ["Python", "Django", "PostgreSQL"], atsScore: 80 },
    ],
  },
  {
    id: 2, title: "ML Research Intern", type: "Hybrid", location: "Hyderabad", stipend: "₹90,000/mo", duration: "6 months",
    skills: ["Python", "TensorFlow", "PyTorch", "ML", "Research", "NLP"], description: "Contribute to cutting-edge machine learning research in our AI lab. Work on problems spanning natural language processing, computer vision, and recommendation systems. Your research may be published at top-tier conferences like NeurIPS, ICML, or AAAI.",
    openings: 5, deadline: "Apr 15, 2026", status: "Active",
    department: "AI Research Lab", teamSize: "5-8 researchers", startDate: "Jul 1, 2026", experienceLevel: "1-2 internships + research experience",
    responsibilities: [
      "Conduct original research in machine learning and deep learning",
      "Implement and experiment with novel model architectures",
      "Analyze large-scale datasets and derive meaningful insights",
      "Write research papers for top-tier ML conferences",
      "Present findings to the research team in weekly seminars",
      "Collaborate with product teams to deploy research into production",
    ],
    requirements: [
      "Strong mathematical foundation (linear algebra, probability, optimization)",
      "Proficiency in Python and deep learning frameworks (TensorFlow/PyTorch)",
      "Understanding of ML fundamentals (supervised, unsupervised, reinforcement learning)",
      "Experience reading and implementing research papers",
      "Currently pursuing B.Tech/M.Tech/PhD in CS, Math, or related field",
    ],
    niceToHave: [
      "Published research papers in ML/AI conferences",
      "Experience with NLP or Computer Vision",
      "Kaggle competitions or similar ML challenges",
      "Knowledge of distributed training (Horovod, DeepSpeed)",
    ],
    perks: [
      "₹90,000/month stipend",
      "Access to GPU clusters (A100, H100)",
      "Conference attendance sponsorship",
      "Co-authorship on published papers",
      "Flexible hybrid work arrangement",
      "Research mentorship from PhD researchers",
    ],
    aboutTeam: "Our AI Research Lab focuses on advancing the state-of-the-art in machine learning. We have published 15+ papers at top conferences in the last year. The team consists of PhD researchers, ML engineers, and research interns working on diverse problems.",
    hiringProcess: ["Resume + Research Portfolio Review", "ML Coding Assessment (2 hours)", "Research Discussion Interview (60 min)", "Presentation of Past Research (30 min)", "Team Fit Interview (30 min)"],
    postedDate: "Feb 20, 2026", views: 1523,
    applicants: [
      { name: "Ananya Singh", avatar: "AS", college: "BITS Pilani", match: 88, status: "Shortlisted", branch: "CSE", skills: ["Python", "SQL", "Spark"], atsScore: 82 },
      { name: "Karthik Nair", avatar: "KN", college: "NIT Trichy", match: 82, status: "Applied", branch: "IT", skills: ["Java", "Spring", "Docker"], atsScore: 85 },
    ],
  },
  {
    id: 3, title: "Frontend Developer Intern", type: "Remote", location: "Remote", stipend: "₹50,000/mo", duration: "3 months",
    skills: ["React", "TypeScript", "CSS", "Testing", "Figma"], description: "Build beautiful, performant, and accessible user interfaces for our web platform. Work closely with designers and product managers to translate Figma mockups into pixel-perfect React components. You'll own features end-to-end from design to deployment.",
    openings: 8, deadline: "Apr 1, 2026", status: "Active",
    department: "Product Engineering", teamSize: "10-15 engineers", startDate: "Jun 15, 2026", experienceLevel: "0-1 internships",
    responsibilities: [
      "Build responsive and accessible React components from Figma designs",
      "Write comprehensive unit and integration tests",
      "Optimize frontend performance (bundle size, rendering, caching)",
      "Collaborate with backend engineers on API design",
      "Participate in design reviews and provide UX feedback",
      "Maintain and improve the component library and design system",
    ],
    requirements: [
      "Strong proficiency in React and TypeScript",
      "Solid understanding of HTML, CSS, and responsive design",
      "Experience with state management (Redux, Zustand, or Context)",
      "Knowledge of testing frameworks (Jest, React Testing Library)",
      "Eye for design and attention to pixel-perfect implementation",
    ],
    niceToHave: [
      "Experience with Next.js or similar SSR frameworks",
      "Familiarity with Figma and design tools",
      "Knowledge of accessibility standards (WCAG)",
      "Experience with animation libraries (Framer Motion, GSAP)",
    ],
    perks: [
      "₹50,000/month stipend",
      "Fully remote work from anywhere in India",
      "Home office setup allowance (₹10,000)",
      "Flexible working hours",
      "Weekly virtual team activities",
      "Access to design tools and learning platforms",
    ],
    aboutTeam: "The Product Engineering team builds the user-facing features of our platform. We care deeply about user experience, performance, and accessibility. Our frontend stack includes React, TypeScript, Tailwind CSS, and a custom design system.",
    hiringProcess: ["Take-home UI Challenge (48 hours)", "Technical Interview - React & JS (45 min)", "Live Coding - Build a Component (30 min)", "Culture Fit Interview (20 min)"],
    postedDate: "Feb 25, 2026", views: 3412,
    applicants: [
      { name: "Sneha Patel", avatar: "SP", college: "IIIT Hyderabad", match: 80, status: "Applied", branch: "ECE", skills: ["C++", "IoT", "Python"], atsScore: 78 },
      { name: "Arjun Reddy", avatar: "AR", college: "IIT Madras", match: 86, status: "Shortlisted", branch: "CSE", skills: ["Go", "Docker", "K8s"], atsScore: 90 },
      { name: "Priya Sharma", avatar: "PS", college: "IIT Bombay", match: 90, status: "Interview", branch: "CSE", skills: ["React", "Node.js", "TypeScript"], atsScore: 88 },
    ],
  },
  {
    id: 4, title: "Data Analyst Intern", type: "Onsite", location: "Delhi", stipend: "₹45,000/mo", duration: "3 months",
    skills: ["Python", "SQL", "Tableau", "Excel", "Statistics"], description: "Analyze business data and create actionable dashboards for leadership. Work with cross-functional teams to identify trends, measure KPIs, and drive data-informed decisions across the organization.",
    openings: 4, deadline: "Mar 25, 2026", status: "Closed",
    department: "Business Intelligence", teamSize: "6-8 analysts", startDate: "May 1, 2026", experienceLevel: "0-1 internships",
    responsibilities: [
      "Build and maintain interactive Tableau dashboards for stakeholders",
      "Write complex SQL queries to extract and transform data",
      "Conduct A/B test analysis and statistical hypothesis testing",
      "Create weekly and monthly business performance reports",
      "Identify trends and anomalies in business metrics",
      "Present findings to leadership in clear, actionable formats",
    ],
    requirements: [
      "Strong SQL skills and experience with relational databases",
      "Proficiency in Python for data analysis (Pandas, NumPy)",
      "Experience with visualization tools (Tableau, Power BI, or similar)",
      "Strong statistical foundation and analytical thinking",
      "Excellent communication and presentation skills",
    ],
    niceToHave: [
      "Experience with Apache Spark or big data tools",
      "Knowledge of A/B testing methodologies",
      "Familiarity with data warehousing concepts",
      "Previous analytics internship experience",
    ],
    perks: [
      "₹45,000/month stipend",
      "Free lunch and snacks",
      "Transport allowance",
      "Tableau Desktop license",
      "Data analytics course sponsorship",
    ],
    aboutTeam: "The Business Intelligence team provides data-driven insights to every department in the company. We maintain a data warehouse, build self-serve analytics tools, and partner with leadership on strategic decisions.",
    hiringProcess: ["SQL Assessment (1 hour)", "Case Study Presentation (45 min)", "Technical Interview - Statistics & Python (30 min)", "HR Round (20 min)"],
    postedDate: "Feb 10, 2026", views: 1876,
    applicants: [
      { name: "Ananya Singh", avatar: "AS", college: "BITS Pilani", match: 88, status: "Selected", branch: "CSE", skills: ["Python", "SQL", "Tableau"], atsScore: 82 },
    ],
  },
];

const statusColors: Record<string, string> = {
  Applied: "border-blue-200 text-blue-500 bg-blue-50",
  Shortlisted: "border-emerald-200 text-emerald-500 bg-emerald-50",
  Interview: "border-amber-200 text-amber-500 bg-amber-50",
  Selected: "border-purple-200 text-purple-500 bg-purple-50",
  Rejected: "border-red-200 text-red-500 bg-red-50",
};

export default function CompanyJobs() {
  const [jobs, setJobs] = useState(initialJobs);
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newJob, setNewJob] = useState({ title: "", type: "Onsite", location: "", stipend: "", duration: "", skills: "", description: "", openings: "", deadline: "" });

  const handleCreateJob = () => {
    if (!newJob.title || !newJob.location) { toast.error("Please fill in required fields"); return; }
    const job: JobListing = {
      id: jobs.length + 1, title: newJob.title, type: newJob.type, location: newJob.location, stipend: newJob.stipend, duration: newJob.duration,
      skills: newJob.skills.split(",").map((s) => s.trim()).filter(Boolean),
      description: newJob.description, openings: parseInt(newJob.openings) || 1, deadline: newJob.deadline, status: "Active", applicants: [],
      department: "Engineering", teamSize: "TBD", startDate: "TBD", experienceLevel: "Any",
      responsibilities: [], requirements: [], niceToHave: [], perks: [],
      aboutTeam: "", hiringProcess: [], postedDate: "Mar 6, 2026", views: 0,
    };
    setJobs([job, ...jobs]);
    setShowCreate(false);
    setNewJob({ title: "", type: "Onsite", location: "", stipend: "", duration: "", skills: "", description: "", openings: "", deadline: "" });
    toast.success("Job listing created successfully!");
  };

  const updateApplicantStatus = (jobId: number, applicantName: string, newStatus: string) => {
    setJobs(jobs.map((j) => j.id === jobId ? { ...j, applicants: j.applicants.map((a) => a.name === applicantName ? { ...a, status: newStatus } : a) } : j));
    if (selectedJob?.id === jobId) {
      setSelectedJob({ ...selectedJob, applicants: selectedJob.applicants.map((a) => a.name === applicantName ? { ...a, status: newStatus } : a) });
    }
    toast.success(`${applicantName} marked as ${newStatus}`);
  };

  return (
    <CompanyDashboardLayout title="Job Listings & Applicants" subtitle="Manage your internship and job listings">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="border-emerald-200 text-emerald-500 bg-emerald-50">{jobs.filter((j) => j.status === "Active").length} Active</Badge>
          <Badge variant="outline" className="border-gray-200 text-gray-400">{jobs.filter((j) => j.status === "Closed").length} Closed</Badge>
          <span className="text-sm text-gray-400">{jobs.reduce((s, j) => s + j.applicants.length, 0)} total applicants</span>
        </div>
        <Button onClick={() => setShowCreate(true)} className="bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] hover:from-[#2563EB] hover:to-[#1E40AF] text-white">
          <Plus className="w-4 h-4 mr-2" /> Create Listing
        </Button>
      </div>

      {/* Job Cards */}
      <div className="space-y-4">
        {jobs.map((job) => (
          <Card key={job.id} className="bg-white border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer" onClick={() => setSelectedJob(job)}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-base font-semibold text-gray-900">{job.title}</h3>
                    <Badge variant="outline" className={job.status === "Active" ? "border-emerald-200 text-emerald-500 bg-emerald-50" : "border-gray-200 text-gray-400"}>{job.status}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-gray-400 mb-3">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                    <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" /> {job.stipend}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {job.duration}</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {job.openings} openings</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Deadline: {job.deadline}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {job.skills.map((s) => (
                      <Badge key={s} variant="outline" className="text-xs border-[#3B82F6]/20 text-[#3B82F6] bg-[#3B82F6]/5">{s}</Badge>
                    ))}
                    <Badge variant="outline" className="text-xs border-gray-200 text-gray-400">{job.type}</Badge>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-4">
                  <p className="text-2xl font-bold text-[#3B82F6]">{job.applicants.length}</p>
                  <p className="text-xs text-gray-400">Applicants</p>
                  <div className="flex -space-x-2 mt-2 justify-end">
                    {job.applicants.slice(0, 4).map((a, i) => (
                      <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-[9px] font-bold text-white border-2 border-white">{a.avatar}</div>
                    ))}
                    {job.applicants.length > 4 && (
                      <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-[9px] font-bold text-gray-500 border-2 border-white">+{job.applicants.length - 4}</div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Job Dialog */}
      <Dialog open={!!selectedJob} onOpenChange={() => setSelectedJob(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white">
          {selectedJob && (
            <>
              <DialogHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <DialogTitle className="text-xl font-bold text-gray-900">{selectedJob.title}</DialogTitle>
                    <p className="text-sm text-gray-500 mt-1">{selectedJob.department}</p>
                  </div>
                  <Badge variant="outline" className={selectedJob.status === "Active" ? "border-emerald-200 text-emerald-500 bg-emerald-50" : "border-gray-200 text-gray-400"}>{selectedJob.status}</Badge>
                </div>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Quick Info Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { icon: MapPin, label: "Location", value: selectedJob.location },
                    { icon: DollarSign, label: "Stipend", value: selectedJob.stipend },
                    { icon: Clock, label: "Duration", value: selectedJob.duration },
                    { icon: Users, label: "Openings", value: `${selectedJob.openings} positions` },
                    { icon: Calendar, label: "Start Date", value: selectedJob.startDate },
                    { icon: GraduationCap, label: "Experience", value: selectedJob.experienceLevel },
                    { icon: Building2, label: "Team Size", value: selectedJob.teamSize },
                    { icon: Briefcase, label: "Work Type", value: selectedJob.type },
                  ].map((info, i) => (
                    <div key={i} className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                      <info.icon className="w-4 h-4 text-[#3B82F6] mb-1" />
                      <p className="text-xs text-gray-400">{info.label}</p>
                      <p className="text-sm font-medium text-gray-900">{info.value}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Posted: {selectedJob.postedDate}</span>
                  <span className="flex items-center gap-1"><BarChart3 className="w-3 h-3" /> {selectedJob.views.toLocaleString()} views</span>
                  <span className="flex items-center gap-1"><Target className="w-3 h-3" /> Deadline: <span className="text-red-500 font-medium">{selectedJob.deadline}</span></span>
                </div>

                <Separator />

                {/* Description */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2"><BookOpen className="w-4 h-4 text-[#3B82F6]" /> About the Role</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{selectedJob.description}</p>
                </div>

                {/* About Team */}
                {selectedJob.aboutTeam && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2"><Users className="w-4 h-4 text-[#8B5CF6]" /> About the Team</h4>
                    <p className="text-sm text-gray-600 leading-relaxed bg-purple-50 border border-purple-100 p-4 rounded-xl">{selectedJob.aboutTeam}</p>
                  </div>
                )}

                <Separator />

                {/* Required Skills */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2"><Code className="w-4 h-4 text-[#3B82F6]" /> Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedJob.skills.map((s) => (
                      <Badge key={s} variant="outline" className="border-[#3B82F6]/20 text-[#3B82F6] bg-[#3B82F6]/5">{s}</Badge>
                    ))}
                  </div>
                </div>

                {/* Responsibilities */}
                {selectedJob.responsibilities.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2"><Target className="w-4 h-4 text-[#06D6A0]" /> Responsibilities</h4>
                    <ul className="space-y-2">
                      {selectedJob.responsibilities.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Requirements */}
                {selectedJob.requirements.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2"><GraduationCap className="w-4 h-4 text-[#8B5CF6]" /> Requirements</h4>
                    <ul className="space-y-2">
                      {selectedJob.requirements.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                          <Zap className="w-4 h-4 text-[#8B5CF6] mt-0.5 shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Nice to Have */}
                {selectedJob.niceToHave.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2"><Star className="w-4 h-4 text-[#F59E0B]" /> Nice to Have</h4>
                    <ul className="space-y-2">
                      {selectedJob.niceToHave.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-500">
                          <Star className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <Separator />

                {/* Perks */}
                {selectedJob.perks.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><Award className="w-4 h-4 text-[#F59E0B]" /> Perks & Benefits</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedJob.perks.map((perk, i) => (
                        <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg bg-amber-50 border border-amber-100">
                          <Star className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span className="text-xs text-gray-700">{perk}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Hiring Process */}
                {selectedJob.hiringProcess.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-[#06D6A0]" /> Hiring Process</h4>
                    <div className="flex flex-col gap-2">
                      {selectedJob.hiringProcess.map((step, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-full bg-[#3B82F6]/10 flex items-center justify-center text-xs font-bold text-[#3B82F6] shrink-0">{i + 1}</div>
                          <div className="flex-1 p-2.5 rounded-lg bg-gray-50 border border-gray-100">
                            <span className="text-sm text-gray-700">{step}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Separator />

                {/* Applicants */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#3B82F6]" /> Applicants ({selectedJob.applicants.length})
                  </h4>
                  {selectedJob.applicants.length === 0 ? (
                    <p className="text-sm text-gray-400 italic">No applicants yet</p>
                  ) : (
                    <div className="space-y-3">
                      {selectedJob.applicants.map((a) => (
                        <div key={a.name} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-sm font-bold text-white shrink-0">{a.avatar}</div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-900">{a.name}</p>
                            <p className="text-xs text-gray-400">{a.college} • {a.branch}</p>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-xs text-gray-400">Match: <span className="font-bold text-[#3B82F6]">{a.match}%</span></span>
                              <span className="text-xs text-gray-400">ATS: <span className="font-bold text-[#8B5CF6]">{a.atsScore}%</span></span>
                            </div>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {a.skills.map((s) => (
                                <Badge key={s} variant="outline" className="text-[10px] border-gray-200 text-gray-400 px-1.5 py-0">{s}</Badge>
                              ))}
                            </div>
                          </div>
                          <Badge variant="outline" className={`text-xs ${statusColors[a.status]} shrink-0`}>{a.status}</Badge>
                          <div className="flex flex-col gap-1 shrink-0">
                            <Button size="sm" variant="outline" className="h-6 text-[10px] px-2 border-emerald-200 text-emerald-500 hover:bg-emerald-50 !bg-transparent" onClick={() => updateApplicantStatus(selectedJob.id, a.name, "Shortlisted")}>
                              <CheckCircle className="w-3 h-3 mr-0.5" /> Shortlist
                            </Button>
                            <Button size="sm" variant="outline" className="h-6 text-[10px] px-2 border-amber-200 text-amber-500 hover:bg-amber-50 !bg-transparent" onClick={() => updateApplicantStatus(selectedJob.id, a.name, "Interview")}>
                              <Star className="w-3 h-3 mr-0.5" /> Interview
                            </Button>
                            <Button size="sm" variant="outline" className="h-6 text-[10px] px-2 border-purple-200 text-purple-500 hover:bg-purple-50 !bg-transparent" onClick={() => updateApplicantStatus(selectedJob.id, a.name, "Selected")}>
                              <CheckCircle className="w-3 h-3 mr-0.5" /> Select
                            </Button>
                            <Button size="sm" variant="outline" className="h-6 text-[10px] px-2 border-red-200 text-red-500 hover:bg-red-50 !bg-transparent" onClick={() => updateApplicantStatus(selectedJob.id, a.name, "Rejected")}>
                              <XCircle className="w-3 h-3 mr-0.5" /> Reject
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Job Dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="max-w-lg bg-white">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-gray-900">Create New Job Listing</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="space-y-1">
              <Label className="text-xs text-gray-600">Job Title *</Label>
              <Input value={newJob.title} onChange={(e) => setNewJob({ ...newJob, title: e.target.value })} placeholder="e.g., Software Engineering Intern" className="bg-gray-50 border-gray-200 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs text-gray-600">Location *</Label>
                <Input value={newJob.location} onChange={(e) => setNewJob({ ...newJob, location: e.target.value })} placeholder="Bangalore" className="bg-gray-50 border-gray-200 text-sm" />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-gray-600">Work Type</Label>
                <Select value={newJob.type} onValueChange={(v) => setNewJob({ ...newJob, type: v })}>
                  <SelectTrigger className="bg-gray-50 border-gray-200 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-white">
                    <SelectItem value="Onsite">Onsite</SelectItem>
                    <SelectItem value="Remote">Remote</SelectItem>
                    <SelectItem value="Hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <Label className="text-xs text-gray-600">Stipend</Label>
                <Input value={newJob.stipend} onChange={(e) => setNewJob({ ...newJob, stipend: e.target.value })} placeholder="₹50,000/mo" className="bg-gray-50 border-gray-200 text-sm" />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-gray-600">Duration</Label>
                <Input value={newJob.duration} onChange={(e) => setNewJob({ ...newJob, duration: e.target.value })} placeholder="3 months" className="bg-gray-50 border-gray-200 text-sm" />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-gray-600">Openings</Label>
                <Input value={newJob.openings} onChange={(e) => setNewJob({ ...newJob, openings: e.target.value })} placeholder="5" className="bg-gray-50 border-gray-200 text-sm" />
              </div>
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-gray-600">Skills (comma-separated)</Label>
              <Input value={newJob.skills} onChange={(e) => setNewJob({ ...newJob, skills: e.target.value })} placeholder="Python, React, Docker" className="bg-gray-50 border-gray-200 text-sm" />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-gray-600">Deadline</Label>
              <Input value={newJob.deadline} onChange={(e) => setNewJob({ ...newJob, deadline: e.target.value })} placeholder="Apr 30, 2026" className="bg-gray-50 border-gray-200 text-sm" />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-gray-600">Description</Label>
              <Textarea value={newJob.description} onChange={(e) => setNewJob({ ...newJob, description: e.target.value })} placeholder="Describe the role..." className="bg-gray-50 border-gray-200 text-sm min-h-[80px]" />
            </div>
            <Button onClick={handleCreateJob} className="w-full bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] hover:from-[#2563EB] hover:to-[#1E40AF] text-white">
              <Plus className="w-4 h-4 mr-2" /> Create Listing
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </CompanyDashboardLayout>
  );
}