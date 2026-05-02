import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  Github,
  Linkedin,
  Globe,
  Calendar,
  Award,
  Star,
  Edit3,
  Save,
  Upload,
  FileText,
  CheckCircle,
  Clock,
  Target,
  TrendingUp,
  BookOpen,
  Code,
  Building2,
  ExternalLink,
} from "lucide-react";
import { useState, useRef } from "react";

interface Education {
  id: number;
  institution: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
  grade: string;
  achievements: string[];
}

interface InternshipExp {
  id: number;
  company: string;
  role: string;
  duration: string;
  description: string;
  skills: string[];
  logo: string;
}

interface Review {
  id: number;
  reviewer: string;
  role: string;
  company: string;
  rating: number;
  comment: string;
  date: string;
}

const profileData = {
  name: "Vedant Lanejkar",
  email: "vedant.lanejkar@iitdelhi.ac.in",
  phone: "+91-9076027036",
  location: "New Delhi, India",
  linkedin: "linkedin.com/in/vedantlanejkar",
  github: "github.com/vedantlanejkar",
  portfolio: "vedantlanejkar.dev",
  bio: "Passionate Computer Science student with a strong foundation in full-stack development, data structures, and algorithms. Actively seeking SDE internship opportunities at top tech companies. Committed to building scalable, user-centric applications.",
  skills: ["Python", "Java", "JavaScript", "TypeScript", "React", "Node.js", "Express", "MongoDB", "PostgreSQL", "Git", "Docker", "AWS", "C++", "DSA"],
  languages: ["English (Fluent)", "Hindi (Native)", "French (Basic)"],
  interests: ["Open Source", "Competitive Programming", "Machine Learning", "System Design"],
  profileCompletion: 85,
};

const educationData: Education[] = [
  {
    id: 1,
    institution: "Indian Institute of Technology, Delhi",
    degree: "B.Tech",
    field: "Computer Science & Engineering",
    startYear: "2022",
    endYear: "2026 (Expected)",
    grade: "CGPA: 8.7/10",
    achievements: ["Dean's List — 3 semesters", "ACM ICPC Regionalist 2024", "Best Project Award — Software Engineering Course"],
  },
  {
    id: 2,
    institution: "Delhi Public School, R.K. Puram",
    degree: "Class XII (CBSE)",
    field: "Science (PCM + CS)",
    startYear: "2020",
    endYear: "2022",
    grade: "95.4%",
    achievements: ["School Topper in Computer Science", "National Science Olympiad — Gold Medal"],
  },
  {
    id: 3,
    institution: "Delhi Public School, R.K. Puram",
    degree: "Class X (CBSE)",
    field: "General",
    startYear: "2018",
    endYear: "2020",
    grade: "97.2%",
    achievements: ["School Rank 1", "NTSE Scholar"],
  },
];

const internshipData: InternshipExp[] = [
  {
    id: 1,
    company: "TechCorp Solutions",
    role: "Software Engineering Intern",
    duration: "Jun 2025 — Aug 2025",
    description: "Developed RESTful APIs serving 10K+ daily requests. Reduced page load time by 40% through frontend optimization. Collaborated with a team of 5 engineers on microservices architecture.",
    skills: ["Node.js", "React", "MongoDB", "Docker"],
    logo: "T",
  },
  {
    id: 2,
    company: "DataViz Labs",
    role: "Data Science Intern",
    duration: "Jan 2025 — Mar 2025",
    description: "Built a sentiment analysis pipeline processing 50K+ reviews. Achieved 89% accuracy using BERT model. Created interactive dashboards for business stakeholders.",
    skills: ["Python", "TensorFlow", "SQL", "Tableau"],
    logo: "D",
  },
  {
    id: 3,
    company: "StartupXYZ",
    role: "Full Stack Developer (Part-time)",
    duration: "Sep 2024 — Dec 2024",
    description: "Designed and built an e-commerce platform MVP from scratch. Implemented user authentication, payment gateway integration, and deployed on AWS.",
    skills: ["React", "Express", "PostgreSQL", "AWS"],
    logo: "S",
  },
];

const reviewData: Review[] = [
  {
    id: 1,
    reviewer: "Rajesh Kumar",
    role: "Engineering Manager",
    company: "TechCorp Solutions",
    rating: 5,
    comment: "Vedant is an exceptional intern who consistently delivered high-quality code. His problem-solving skills and ability to learn quickly made him a valuable team member. He took ownership of complex features and delivered them ahead of schedule.",
    date: "Aug 2025",
  },
  {
    id: 2,
    reviewer: "Dr. Priya Mehta",
    role: "Professor, CSE Department",
    company: "IIT Delhi",
    rating: 5,
    comment: "One of the brightest students in the batch. Vedant's project on distributed systems was outstanding and showed deep understanding of system design principles. Highly recommended for any engineering role.",
    date: "May 2025",
  },
  {
    id: 3,
    reviewer: "Ankit Sharma",
    role: "CTO",
    company: "DataViz Labs",
    rating: 4,
    comment: "Vedant demonstrated strong analytical skills during his internship. He quickly grasped ML concepts and built production-ready pipelines. His communication and presentation skills are also commendable.",
    date: "Mar 2025",
  },
];

const logoColors: Record<string, string> = {
  T: "#8B5CF6", D: "#06D6A0", S: "#FFB800",
};

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(profileData);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const completionItems = [
    { label: "Basic Info", done: true },
    { label: "Education", done: true },
    { label: "Internships", done: true },
    { label: "Skills", done: true },
    { label: "Profile Photo", done: false },
    { label: "Portfolio Link", done: true },
    { label: "Certifications", done: false },
  ];

  return (
    <DashboardLayout title="My Profile" subtitle="Complete your profile for better placement matches">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Header */}
          <Card className="bg-white border-gray-100 shadow-sm overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] relative">
              <div className="absolute -bottom-12 left-6">
                <div
                  className="w-24 h-24 rounded-2xl bg-white border-4 border-white shadow-lg flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input ref={fileInputRef} type="file" accept="image/*" className="hidden" />
                  <div className="w-full h-full rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06D6A0] flex items-center justify-center">
                    <User className="w-10 h-10 text-white" />
                  </div>
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="absolute top-4 right-4 bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? <><Save className="w-4 h-4 mr-1" /> Save</> : <><Edit3 className="w-4 h-4 mr-1" /> Edit</>}
              </Button>
            </div>
            <CardContent className="pt-16 pb-6 px-6">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                  {isEditing ? (
                    <Input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} className="text-2xl font-bold border-gray-200 mb-2 h-auto py-1 px-2" />
                  ) : (
                    <h2 className="text-2xl font-bold text-gray-900">{profile.name}</h2>
                  )}
                  <p className="text-sm text-gray-500 mt-1">B.Tech CSE • IIT Delhi • 4th Year</p>
                  <p className="text-xs text-gray-400 mt-0.5">Vedant Lanejkar</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="border-gray-200 text-gray-500 hover:text-[#8B5CF6] !bg-transparent">
                    <Upload className="w-4 h-4 mr-1" /> Upload Photo
                  </Button>
                  <Button size="sm" variant="outline" className="border-gray-200 text-gray-500 hover:text-[#8B5CF6] !bg-transparent">
                    <FileText className="w-4 h-4 mr-1" /> Export PDF
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact & Social */}
          <Card className="bg-white border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-semibold text-gray-900">Contact & Social</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { icon: Mail, label: "Email", value: profile.email, key: "email" },
                  { icon: Phone, label: "Phone", value: profile.phone, key: "phone" },
                  { icon: MapPin, label: "Location", value: profile.location, key: "location" },
                  { icon: Linkedin, label: "LinkedIn", value: profile.linkedin, key: "linkedin" },
                  { icon: Github, label: "GitHub", value: profile.github, key: "github" },
                  { icon: Globe, label: "Portfolio", value: profile.portfolio, key: "portfolio" },
                ].map((item) => (
                  <div key={item.key} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <item.icon className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-400">{item.label}</p>
                      {isEditing ? (
                        <Input
                          value={item.value}
                          onChange={(e) => setProfile({ ...profile, [item.key]: e.target.value })}
                          className="h-7 text-sm border-gray-200 mt-0.5 px-2"
                        />
                      ) : (
                        <p className="text-sm text-gray-900 truncate">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Bio */}
          <Card className="bg-white border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-semibold text-gray-900">About Me</CardTitle>
            </CardHeader>
            <CardContent>
              {isEditing ? (
                <Textarea
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  className="bg-gray-50 border-gray-200 text-gray-900 min-h-[100px]"
                />
              ) : (
                <p className="text-sm text-gray-600 leading-relaxed">{profile.bio}</p>
              )}
              <div className="mt-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((skill) => (
                    <Badge key={skill} variant="outline" className="border-[#8B5CF6]/20 text-[#8B5CF6] bg-[#8B5CF6]/5">{skill}</Badge>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex gap-8">
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Languages</h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.languages.map((lang) => (
                      <Badge key={lang} variant="outline" className="border-gray-200 text-gray-500">{lang}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Interests</h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.interests.map((interest) => (
                      <Badge key={interest} variant="outline" className="border-emerald-200 text-emerald-500 bg-emerald-50">{interest}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Education */}
          <Card className="bg-white border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#8B5CF6]" /> Education
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {educationData.map((edu) => (
                <div key={edu.id} className="p-4 rounded-xl bg-gray-50 border border-gray-100 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">{edu.institution}</h4>
                      <p className="text-sm text-gray-600">{edu.degree} — {edu.field}</p>
                    </div>
                    <Badge variant="outline" className="border-[#8B5CF6]/20 text-[#8B5CF6] bg-[#8B5CF6]/5 text-xs shrink-0">{edu.grade}</Badge>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Calendar className="w-3 h-3" /> {edu.startYear} — {edu.endYear}
                  </div>
                  {edu.achievements.length > 0 && (
                    <div className="space-y-1">
                      {edu.achievements.map((ach, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                          <Award className="w-3 h-3 text-amber-500 shrink-0" /> {ach}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Internship Experience */}
          <Card className="bg-white border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#06D6A0]" /> Internship Experience
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {internshipData.map((intern) => (
                <div key={intern.id} className="p-4 rounded-xl bg-gray-50 border border-gray-100 space-y-3">
                  <div className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0"
                      style={{ backgroundColor: `${logoColors[intern.logo]}15`, color: logoColors[intern.logo] }}
                    >
                      {intern.logo}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-gray-900">{intern.role}</h4>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5" /> {intern.company}
                      </p>
                      <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                        <Calendar className="w-3 h-3" /> {intern.duration}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{intern.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {intern.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="border-[#8B5CF6]/20 text-[#8B5CF6] bg-[#8B5CF6]/5 text-xs">{skill}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Reviews */}
          <Card className="bg-white border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
                <Star className="w-4 h-4 text-[#FFB800]" /> Reviews & Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {reviewData.map((review) => (
                <div key={review.id} className="p-4 rounded-xl bg-gray-50 border border-gray-100 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">{review.reviewer}</h4>
                      <p className="text-xs text-gray-500">{review.role} • {review.company}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? "text-amber-400 fill-amber-400" : "text-gray-200"}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed italic">"{review.comment}"</p>
                  <p className="text-xs text-gray-400">{review.date}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Profile Completion & Stats */}
        <div className="space-y-6">
          {/* Profile Completion */}
          <Card className="bg-white border-gray-100 shadow-sm sticky top-24">
            <CardHeader>
              <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
                <Target className="w-4 h-4 text-[#8B5CF6]" /> Profile Completion
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-[#8B5CF6]">{profile.profileCompletion}%</div>
                <p className="text-xs text-gray-400 mt-1">Complete your profile for better matches</p>
              </div>
              <Progress value={profile.profileCompletion} className="h-2 bg-gray-100 mb-4" />
              <div className="space-y-2">
                {completionItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    {item.done ? (
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                    )}
                    <span className={item.done ? "text-gray-500" : "text-gray-900 font-medium"}>{item.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="bg-white border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-sm font-semibold text-gray-900">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { icon: TrendingUp, label: "Placement Readiness", value: "72%", color: "#8B5CF6" },
                { icon: FileText, label: "Resume Score", value: "82/100", color: "#06D6A0" },
                { icon: Briefcase, label: "Applications", value: "8 active", color: "#3B82F6" },
                { icon: Code, label: "Problems Solved", value: "115", color: "#FFB800" },
                { icon: BookOpen, label: "Courses Completed", value: "4/6", color: "#EF4444" },
                { icon: Clock, label: "Study Hours", value: "77h total", color: "#06D6A0" },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-gray-50">
                  <stat.icon className="w-4 h-4 shrink-0" style={{ color: stat.color }} />
                  <span className="text-sm text-gray-600 flex-1">{stat.label}</span>
                  <span className="text-sm font-semibold" style={{ color: stat.color }}>{stat.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Certifications */}
          <Card className="bg-white border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-[#FFB800]" /> Certifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: "AWS Cloud Practitioner", issuer: "Amazon", date: "Jan 2026" },
                { name: "React Developer Certificate", issuer: "Meta", date: "Nov 2025" },
                { name: "Data Structures Specialization", issuer: "Coursera", date: "Aug 2025" },
              ].map((cert, i) => (
                <div key={i} className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <h4 className="text-sm font-medium text-gray-900">{cert.name}</h4>
                  <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                    <span>{cert.issuer}</span>
                    <span>•</span>
                    <span>{cert.date}</span>
                  </div>
                </div>
              ))}
              <Button variant="outline" size="sm" className="w-full border-dashed border-gray-200 text-gray-500 hover:text-[#8B5CF6] !bg-transparent">
                + Add Certification
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}