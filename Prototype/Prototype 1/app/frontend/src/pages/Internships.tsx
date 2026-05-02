import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  MapPin,
  DollarSign,
  Clock,
  Bookmark,
  ExternalLink,
  Search,
  Building2,
  Target,
  Filter,
  Users,
  Calendar,
  CheckCircle,
  Star,
  Briefcase,
  GraduationCap,
  Globe,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Internship {
  id: number;
  company: string;
  role: string;
  location: string;
  stipend: string;
  duration: string;
  type: string;
  matchPercent: number;
  skills: string[];
  logo: string;
  saved: boolean;
  description: string;
  responsibilities: string[];
  requirements: string[];
  perks: string[];
  teamSize: string;
  startDate: string;
  applicationDeadline: string;
  companyDescription: string;
  openings: number;
  applyUrl: string;
}

const internships: Internship[] = [
  {
    id: 1, company: "Google", role: "Software Engineering Intern", location: "Bangalore", stipend: "₹80,000/mo", duration: "3 months", type: "Onsite", matchPercent: 92, skills: ["Python", "DSA", "System Design"], logo: "G", saved: false,
    description: "Join Google's engineering team to work on large-scale distributed systems that serve billions of users. You'll collaborate with world-class engineers on projects that impact millions.",
    responsibilities: ["Design and implement scalable backend services", "Write clean, efficient, and well-documented code", "Participate in code reviews and design discussions", "Collaborate with cross-functional teams on product features"],
    requirements: ["Strong knowledge of DSA and algorithms", "Proficiency in Python or C++", "Understanding of system design principles", "Currently pursuing B.Tech/M.Tech in CS or related field"],
    perks: ["Free meals & snacks", "Gym membership", "Learning stipend", "Return offer opportunity"],
    teamSize: "8-12 engineers", startDate: "Jun 1, 2026", applicationDeadline: "Mar 30, 2026", companyDescription: "Google is a multinational technology company specializing in Internet-related services and products.", openings: 15, applyUrl: "https://careers.google.com/jobs/results/",
  },
  {
    id: 2, company: "Microsoft", role: "SDE Intern", location: "Hyderabad", stipend: "₹75,000/mo", duration: "6 months", type: "Hybrid", matchPercent: 88, skills: ["C++", "Azure", "React"], logo: "M", saved: true,
    description: "Work with Microsoft's Azure team to build cloud-native applications and services. Gain hands-on experience with enterprise-grade cloud infrastructure.",
    responsibilities: ["Develop features for Azure cloud platform", "Build and maintain microservices", "Write unit and integration tests", "Participate in agile sprint ceremonies"],
    requirements: ["Experience with C++ or C#", "Knowledge of cloud computing concepts", "Familiarity with React or Angular", "Strong problem-solving skills"],
    perks: ["Hybrid work flexibility", "Health insurance", "Microsoft certifications", "Mentorship program"],
    teamSize: "6-10 engineers", startDate: "Jul 1, 2026", applicationDeadline: "Apr 15, 2026", companyDescription: "Microsoft Corporation is an American multinational technology corporation producing computer software and consumer electronics.", openings: 20, applyUrl: "https://careers.microsoft.com/",
  },
  {
    id: 3, company: "Amazon", role: "Backend Developer Intern", location: "Remote", stipend: "₹60,000/mo", duration: "3 months", type: "Remote", matchPercent: 85, skills: ["Java", "AWS", "Microservices"], logo: "A", saved: false,
    description: "Build and scale backend systems for Amazon's e-commerce platform. Work on services handling millions of transactions daily.",
    responsibilities: ["Design RESTful APIs for e-commerce services", "Optimize database queries for performance", "Implement CI/CD pipelines", "Monitor and troubleshoot production systems"],
    requirements: ["Strong Java programming skills", "Understanding of AWS services", "Knowledge of microservices architecture", "Experience with SQL and NoSQL databases"],
    perks: ["Fully remote work", "AWS credits for learning", "Performance bonus", "Career development workshops"],
    teamSize: "5-8 engineers", startDate: "May 15, 2026", applicationDeadline: "Mar 20, 2026", companyDescription: "Amazon is a multinational technology company focusing on e-commerce, cloud computing, and artificial intelligence.", openings: 25, applyUrl: "https://www.amazon.jobs/",
  },
  {
    id: 4, company: "Flipkart", role: "Full Stack Intern", location: "Bangalore", stipend: "₹50,000/mo", duration: "4 months", type: "Onsite", matchPercent: 80, skills: ["React", "Node.js", "MongoDB"], logo: "F", saved: false,
    description: "Join Flipkart's product engineering team to build consumer-facing features for India's largest e-commerce platform.",
    responsibilities: ["Build responsive UI components with React", "Develop Node.js backend APIs", "Work with MongoDB for data storage", "Collaborate with designers on UX improvements"],
    requirements: ["Proficiency in JavaScript/TypeScript", "Experience with React and Node.js", "Understanding of REST APIs", "Basic knowledge of databases"],
    perks: ["Free lunch", "Transport allowance", "Flipkart employee discounts", "Team outings"],
    teamSize: "10-15 engineers", startDate: "Jun 15, 2026", applicationDeadline: "Apr 1, 2026", companyDescription: "Flipkart is an Indian e-commerce company headquartered in Bangalore, Karnataka.", openings: 12, applyUrl: "https://www.flipkartcareers.com/",
  },
  {
    id: 5, company: "Razorpay", role: "Platform Engineering Intern", location: "Bangalore", stipend: "₹55,000/mo", duration: "3 months", type: "Onsite", matchPercent: 76, skills: ["Go", "Docker", "Kubernetes"], logo: "R", saved: true,
    description: "Work on Razorpay's payment infrastructure platform that processes billions of rupees in transactions. Build reliable, scalable fintech systems.",
    responsibilities: ["Build platform tools and automation", "Work with containerized deployments", "Improve system reliability and monitoring", "Develop internal developer tools"],
    requirements: ["Knowledge of Go or Python", "Understanding of Docker and containers", "Basic Kubernetes knowledge", "Interest in fintech and payments"],
    perks: ["Stock options", "Health & wellness benefits", "Learning budget", "Flexible hours"],
    teamSize: "4-6 engineers", startDate: "Jul 1, 2026", applicationDeadline: "Apr 10, 2026", companyDescription: "Razorpay is an Indian fintech company that provides payment solutions to businesses.", openings: 5, applyUrl: "https://razorpay.com/careers/",
  },
  {
    id: 6, company: "Zomato", role: "Data Engineering Intern", location: "Delhi", stipend: "₹45,000/mo", duration: "3 months", type: "Hybrid", matchPercent: 72, skills: ["Python", "SQL", "Spark"], logo: "Z", saved: false,
    description: "Join Zomato's data team to build data pipelines and analytics systems that power food delivery recommendations for millions of users.",
    responsibilities: ["Build ETL pipelines with Apache Spark", "Optimize SQL queries for analytics", "Create data models and dashboards", "Work with real-time streaming data"],
    requirements: ["Strong Python skills", "Proficiency in SQL", "Basic knowledge of Apache Spark", "Understanding of data warehousing concepts"],
    perks: ["Free Zomato Gold membership", "Hybrid work model", "Team dinners", "Learning allowance"],
    teamSize: "6-8 engineers", startDate: "Jun 1, 2026", applicationDeadline: "Mar 25, 2026", companyDescription: "Zomato is an Indian multinational restaurant aggregator and food delivery company.", openings: 8, applyUrl: "https://www.zomato.com/careers",
  },
];

const logoColors: Record<string, string> = {
  G: "#4285F4", M: "#00A4EF", A: "#FF9900", F: "#FFB800",
  R: "#3B82F6", Z: "#EF4444", P: "#6D28D9", S: "#FF6B00",
};

export default function InternshipsPage() {
  const [search, setSearch] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [locationFilter, setLocationFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [data, setData] = useState(internships);
  const [selectedInternship, setSelectedInternship] = useState<Internship | null>(null);

  const toggleSave = (id: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setData(data.map((item) => (item.id === id ? { ...item, saved: !item.saved } : item)));
  };

  const handleApply = (internship: Internship, e?: React.MouseEvent) => {
    e?.stopPropagation();
    toast.success(`Application started for ${internship.role} at ${internship.company}!`, {
      description: "Redirecting to the company's career page...",
      duration: 3000,
    });
    setTimeout(() => {
      window.open(internship.applyUrl, "_blank", "noopener,noreferrer");
    }, 1000);
  };

  const filtered = data.filter((item) => {
    if (search && !item.company.toLowerCase().includes(search.toLowerCase()) && !item.role.toLowerCase().includes(search.toLowerCase())) return false;
    if (savedOnly && !item.saved) return false;
    if (locationFilter !== "all" && item.location !== locationFilter) return false;
    if (typeFilter !== "all" && item.type !== typeFilter) return false;
    return true;
  });

  return (
    <DashboardLayout title="Internship Listings" subtitle="Find internships matched to your skill profile">
      {/* Filters Row */}
      <Card className="bg-white border-gray-100 shadow-sm mb-6">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-end gap-4">
            <div className="flex items-center gap-2 text-gray-900 font-semibold shrink-0">
              <Filter className="w-4 h-4 text-[#8B5CF6]" /> Filters
            </div>
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search company or role..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-gray-50 border-gray-200 text-gray-900 pl-9 text-sm focus:border-[#8B5CF6]"
                />
              </div>
            </div>
            <div className="w-[160px]">
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="bg-gray-50 border-gray-200 text-gray-900 text-sm">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent className="bg-white border-gray-200">
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="Bangalore">Bangalore</SelectItem>
                  <SelectItem value="Hyderabad">Hyderabad</SelectItem>
                  <SelectItem value="Delhi">Delhi</SelectItem>
                  <SelectItem value="Remote">Remote</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-[140px]">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="bg-gray-50 border-gray-200 text-gray-900 text-sm">
                  <SelectValue placeholder="Work Type" />
                </SelectTrigger>
                <SelectContent className="bg-white border-gray-200">
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Onsite">Onsite</SelectItem>
                  <SelectItem value="Remote">Remote</SelectItem>
                  <SelectItem value="Hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button
              variant={savedOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setSavedOnly(!savedOnly)}
              className={savedOnly
                ? "bg-[#8B5CF6] hover:bg-[#7C3AED] text-white"
                : "border-gray-200 text-gray-500 hover:bg-[#8B5CF6]/5 hover:text-[#8B5CF6] !bg-transparent"
              }
            >
              <Bookmark className="w-4 h-4 mr-1" /> Saved
            </Button>
          </div>
        </CardContent>
      </Card>

      <p className="text-sm text-gray-400 mb-4">{filtered.length} internships found</p>

      {/* 3-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <Card
            key={item.id}
            className="bg-white border-gray-100 shadow-sm hover:shadow-lg hover:border-[#8B5CF6]/20 transition-all cursor-pointer group"
            onClick={() => setSelectedInternship(item)}
          >
            <CardContent className="p-5">
              <div className="flex items-start gap-3 mb-3">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-lg shrink-0"
                  style={{ backgroundColor: `${logoColors[item.logo]}15`, color: logoColors[item.logo] }}
                >
                  {item.logo}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-gray-900 truncate group-hover:text-[#8B5CF6] transition-colors">{item.role}</h3>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5" /> {item.company}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-100 w-fit mb-3">
                <Target className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-xs font-semibold text-emerald-600">{item.matchPercent}% match</span>
              </div>

              <div className="flex flex-wrap gap-3 text-xs text-gray-400 mb-3">
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.location}</span>
                <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" /> {item.stipend}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {item.duration}</span>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {item.skills.map((skill) => (
                  <Badge key={skill} variant="outline" className="border-[#8B5CF6]/20 text-[#8B5CF6] bg-[#8B5CF6]/5 text-xs">
                    {skill}
                  </Badge>
                ))}
                <Badge variant="outline" className="border-gray-200 text-gray-500 text-xs">{item.type}</Badge>
              </div>

              <div className="flex items-center gap-2">
                <Button size="sm" className="flex-1 bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:from-[#7C3AED] hover:to-[#5B21B6] text-white text-xs" onClick={(e) => handleApply(item, e)}>
                  Apply Now <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={(e) => toggleSave(item.id, e)}
                  className={item.saved
                    ? "border-amber-200 text-amber-500 bg-amber-50 hover:bg-amber-100 hover:text-amber-600"
                    : "border-gray-200 text-gray-400 hover:bg-gray-50 hover:text-gray-600 !bg-transparent"
                  }
                >
                  <Bookmark className={`w-3.5 h-3.5 ${item.saved ? "fill-current" : ""}`} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!selectedInternship} onOpenChange={() => setSelectedInternship(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto bg-white">
          {selectedInternship && (
            <>
              <DialogHeader>
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-xl shrink-0"
                    style={{ backgroundColor: `${logoColors[selectedInternship.logo]}15`, color: logoColors[selectedInternship.logo] }}
                  >
                    {selectedInternship.logo}
                  </div>
                  <div>
                    <DialogTitle className="text-xl font-bold text-gray-900">{selectedInternship.role}</DialogTitle>
                    <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                      <Building2 className="w-4 h-4" /> {selectedInternship.company}
                    </p>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-5 mt-4">
                {/* Quick Info */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { icon: MapPin, label: "Location", value: selectedInternship.location },
                    { icon: DollarSign, label: "Stipend", value: selectedInternship.stipend },
                    { icon: Clock, label: "Duration", value: selectedInternship.duration },
                    { icon: Users, label: "Team Size", value: selectedInternship.teamSize },
                  ].map((info, i) => (
                    <div key={i} className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                      <info.icon className="w-4 h-4 text-[#8B5CF6] mb-1" />
                      <p className="text-xs text-gray-400">{info.label}</p>
                      <p className="text-sm font-medium text-gray-900">{info.value}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100">
                    <Target className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm font-semibold text-emerald-600">{selectedInternship.matchPercent}% match</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100">
                    <Briefcase className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-blue-600">{selectedInternship.openings} openings</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-100">
                    <Calendar className="w-4 h-4 text-amber-500" />
                    <span className="text-sm text-amber-600">Start: {selectedInternship.startDate}</span>
                  </div>
                </div>

                <Separator />

                {/* About Company */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#8B5CF6]" /> About {selectedInternship.company}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{selectedInternship.companyDescription}</p>
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Role Description</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{selectedInternship.description}</p>
                </div>

                {/* Responsibilities */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Responsibilities</h4>
                  <ul className="space-y-2">
                    {selectedInternship.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Requirements */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Requirements</h4>
                  <ul className="space-y-2">
                    {selectedInternship.requirements.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <GraduationCap className="w-4 h-4 text-[#8B5CF6] mt-0.5 shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedInternship.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="border-[#8B5CF6]/20 text-[#8B5CF6] bg-[#8B5CF6]/5">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Perks */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Perks & Benefits</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedInternship.perks.map((perk, i) => (
                      <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-amber-50 border border-amber-100">
                        <Star className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span className="text-sm text-gray-700">{perk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-400">Application Deadline: <span className="text-red-500 font-medium">{selectedInternship.applicationDeadline}</span></p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => toggleSave(selectedInternship.id)}
                      className={selectedInternship.saved
                        ? "border-amber-200 text-amber-500 bg-amber-50 hover:bg-amber-100 hover:text-amber-600"
                        : "border-gray-200 text-gray-500 hover:bg-gray-50 !bg-transparent"
                      }
                    >
                      <Bookmark className={`w-4 h-4 mr-1.5 ${selectedInternship.saved ? "fill-current" : ""}`} />
                      {selectedInternship.saved ? "Saved" : "Save"}
                    </Button>
                    <Button className="bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:from-[#7C3AED] hover:to-[#5B21B6] text-white" onClick={() => handleApply(selectedInternship)}>
                      Apply Now <ExternalLink className="w-4 h-4 ml-1.5" />
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}