import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Building2,
  MapPin,
  DollarSign,
  Users,
  Clock,
  Calendar,
  Star,
  ExternalLink,
  Search,
  Briefcase,
  CheckCircle,
  Globe,
  Target,
  Award,
  Heart,
  GraduationCap,
} from "lucide-react";
import { useState } from "react";

interface CompanyOffer {
  id: number;
  company: string;
  logo: string;
  industry: string;
  location: string;
  rating: number;
  employees: string;
  website: string;
  description: string;
  culture: string[];
  offers: Array<{
    role: string;
    type: string;
    stipend: string;
    duration: string;
    openings: number;
    skills: string[];
    deadline: string;
    description: string;
    benefits: string[];
  }>;
  reviews: Array<{
    author: string;
    rating: number;
    text: string;
  }>;
  hiringProcess: string[];
  featured: boolean;
}

const companies: CompanyOffer[] = [
  {
    id: 1, company: "Google", logo: "G", industry: "Technology", location: "Bangalore, Hyderabad", rating: 4.8, employees: "150,000+", website: "careers.google.com",
    description: "Google is a multinational technology company specializing in Internet-related services and products. We're committed to building technology that improves the lives of as many people as possible.",
    culture: ["Innovation-driven", "20% time for personal projects", "Flat hierarchy", "Diversity & inclusion focused"],
    offers: [
      { role: "Software Engineering Intern", type: "Onsite", stipend: "₹80,000/mo", duration: "3 months", openings: 15, skills: ["Python", "DSA", "System Design", "C++"], deadline: "Mar 30, 2026", description: "Work on large-scale distributed systems serving billions of users.", benefits: ["Free meals", "Gym access", "Learning stipend", "Return offer opportunity", "Relocation support"] },
      { role: "ML Research Intern", type: "Hybrid", stipend: "₹90,000/mo", duration: "6 months", openings: 5, skills: ["Python", "TensorFlow", "ML", "Research"], deadline: "Apr 15, 2026", description: "Contribute to cutting-edge ML research at Google Brain.", benefits: ["Research mentorship", "Publication support", "Conference attendance", "Top-tier compute resources"] },
    ],
    reviews: [
      { author: "Former SDE Intern", rating: 5, text: "Incredible learning experience. The mentorship and project scope were beyond expectations." },
      { author: "ML Intern 2025", rating: 5, text: "Best internship of my life. Got to work on real production systems." },
    ],
    hiringProcess: ["Online Application", "Resume Screening", "Online Coding Test (2 rounds)", "Technical Interview (2 rounds)", "Team Matching", "Offer"],
    featured: true,
  },
  {
    id: 2, company: "Microsoft", logo: "M", industry: "Technology", location: "Hyderabad, Noida", rating: 4.6, employees: "220,000+", website: "careers.microsoft.com",
    description: "Microsoft's mission is to empower every person and every organization on the planet to achieve more.",
    culture: ["Growth mindset", "Work-life balance", "Inclusive culture", "Learn-it-all mentality"],
    offers: [
      { role: "SDE Intern", type: "Hybrid", stipend: "₹75,000/mo", duration: "6 months", openings: 20, skills: ["C++", "Azure", "React", "TypeScript"], deadline: "Apr 15, 2026", description: "Build cloud-native applications and services for Azure platform.", benefits: ["Hybrid flexibility", "Health insurance", "Microsoft certifications", "Mentorship program", "PPO opportunity"] },
      { role: "Product Management Intern", type: "Onsite", stipend: "₹70,000/mo", duration: "3 months", openings: 8, skills: ["Analytics", "Communication", "Strategy", "SQL"], deadline: "Apr 1, 2026", description: "Drive product strategy for Microsoft 365 features.", benefits: ["Leadership exposure", "Cross-team collaboration", "Product workshops", "Executive mentorship"] },
    ],
    reviews: [
      { author: "SDE Intern 2025", rating: 4, text: "Great work-life balance and learning opportunities." },
    ],
    hiringProcess: ["Online Application", "Resume Screening", "Online Assessment", "Technical Interview", "HR Interview", "Offer"],
    featured: true,
  },
  {
    id: 3, company: "Amazon", logo: "A", industry: "E-commerce / Cloud", location: "Bangalore, Remote", rating: 4.3, employees: "1,500,000+", website: "amazon.jobs",
    description: "Amazon is guided by four principles: customer obsession, passion for invention, commitment to operational excellence, and long-term thinking.",
    culture: ["Customer obsession", "Ownership mentality", "Bias for action", "Leadership principles"],
    offers: [
      { role: "Backend Developer Intern", type: "Remote", stipend: "₹60,000/mo", duration: "3 months", openings: 25, skills: ["Java", "AWS", "Microservices", "SQL"], deadline: "Mar 20, 2026", description: "Build and scale backend systems for Amazon's e-commerce platform.", benefits: ["Fully remote", "AWS credits", "Performance bonus", "Career workshops", "Return offer"] },
    ],
    reviews: [
      { author: "Backend Intern 2025", rating: 4, text: "Fast-paced environment with real impact." },
    ],
    hiringProcess: ["Online Application", "Online Assessment (3 sections)", "Technical Interview (2 rounds)", "Bar Raiser Interview", "Offer"],
    featured: false,
  },
  {
    id: 4, company: "Razorpay", logo: "R", industry: "Fintech", location: "Bangalore", rating: 4.5, employees: "3,000+", website: "razorpay.com/careers",
    description: "Razorpay is India's leading full-stack financial solutions company powering payments for over 8 million businesses.",
    culture: ["Move fast", "Transparency", "Ownership", "Customer first"],
    offers: [
      { role: "Platform Engineering Intern", type: "Onsite", stipend: "₹55,000/mo", duration: "3 months", openings: 5, skills: ["Go", "Docker", "Kubernetes", "Linux"], deadline: "Apr 10, 2026", description: "Work on payment infrastructure processing billions of rupees.", benefits: ["Stock options", "Health benefits", "Learning budget", "Flexible hours", "Team events"] },
      { role: "Frontend Intern", type: "Onsite", stipend: "₹50,000/mo", duration: "3 months", openings: 4, skills: ["React", "TypeScript", "CSS", "Testing"], deadline: "Apr 5, 2026", description: "Build beautiful, performant payment interfaces used by millions.", benefits: ["Stock options", "Health benefits", "Learning budget", "Mentorship"] },
    ],
    reviews: [
      { author: "Platform Intern 2025", rating: 5, text: "Startup energy with enterprise-scale problems." },
    ],
    hiringProcess: ["Online Application", "Coding Challenge", "Technical Interview", "Culture Fit Round", "Offer"],
    featured: false,
  },
  {
    id: 5, company: "Flipkart", logo: "F", industry: "E-commerce", location: "Bangalore", rating: 4.2, employees: "30,000+", website: "flipkartcareers.com",
    description: "Flipkart is India's leading e-commerce marketplace with over 450 million registered users.",
    culture: ["Customer first", "Audacious goals", "Bias for action", "Integrity"],
    offers: [
      { role: "Full Stack Intern", type: "Onsite", stipend: "₹50,000/mo", duration: "4 months", openings: 12, skills: ["React", "Node.js", "MongoDB", "Java"], deadline: "Apr 1, 2026", description: "Build consumer-facing features for India's largest e-commerce platform.", benefits: ["Free lunch", "Transport", "Employee discounts", "Team outings", "PPO opportunity"] },
    ],
    reviews: [
      { author: "Full Stack Intern 2025", rating: 4, text: "Great exposure to large-scale systems." },
    ],
    hiringProcess: ["Campus Drive / Online Application", "Online Test", "Technical Interview (2 rounds)", "HR Round", "Offer"],
    featured: false,
  },
];

const logoColors: Record<string, string> = {
  G: "#4285F4", M: "#00A4EF", A: "#FF9900", F: "#FFB800",
  R: "#3B82F6", Z: "#EF4444", P: "#6D28D9", S: "#FF6B00",
};

export default function CompaniesPage() {
  const [search, setSearch] = useState("");
  const [selectedCompany, setSelectedCompany] = useState<CompanyOffer | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFavorites((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const filtered = companies.filter((c) => {
    if (search && !c.company.toLowerCase().includes(search.toLowerCase()) && !c.industry.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const totalOpenings = companies.reduce((sum, c) => sum + c.offers.reduce((s, o) => s + o.openings, 0), 0);

  return (
    <DashboardLayout title="Company Offers" subtitle="Explore companies actively hiring for internships">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Active Companies", value: companies.length, icon: Building2, color: "#8B5CF6" },
          { label: "Total Openings", value: totalOpenings, icon: Briefcase, color: "#06D6A0" },
          { label: "Featured", value: companies.filter((c) => c.featured).length, icon: Star, color: "#FFB800" },
          { label: "Your Matches", value: "4", icon: Target, color: "#3B82F6" },
        ].map((stat, i) => (
          <Card key={i} className="bg-white border-gray-100 shadow-sm">
            <CardContent className="p-4">
              <stat.icon className="w-5 h-5 mb-2" style={{ color: stat.color }} />
              <p className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Search companies by name or industry..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-white border-gray-200 text-gray-900 pl-10 h-12 text-sm shadow-sm focus:border-[#8B5CF6]"
        />
      </div>

      {/* Company Cards */}
      <div className="space-y-6">
        {filtered.map((company) => (
          <Card
            key={company.id}
            className="bg-white border-gray-100 shadow-sm hover:shadow-lg transition-all cursor-pointer"
            onClick={() => setSelectedCompany(company)}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-5">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-2xl shrink-0"
                  style={{ backgroundColor: `${logoColors[company.logo]}15`, color: logoColors[company.logo] }}
                >
                  {company.logo}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold text-gray-900">{company.company}</h3>
                        {company.featured && (
                          <Badge className="bg-amber-50 text-amber-600 border-amber-200" variant="outline">
                            <Star className="w-3 h-3 mr-1 fill-amber-400 text-amber-400" /> Featured
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{company.industry} • {company.employees} employees</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => toggleFavorite(company.id, e)}
                        className={favorites.includes(company.id)
                          ? "border-red-200 text-red-500 bg-red-50 hover:bg-red-100"
                          : "border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-200 !bg-transparent"
                        }
                      >
                        <Heart className={`w-4 h-4 ${favorites.includes(company.id) ? "fill-current" : ""}`} />
                      </Button>
                      <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-amber-50 border border-amber-100">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span className="text-sm font-semibold text-amber-600">{company.rating}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mt-2 line-clamp-2">{company.description}</p>

                  <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {company.location}</span>
                    <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5" /> {company.website}</span>
                  </div>

                  {/* Offers Preview */}
                  <div className="mt-4 space-y-2">
                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Open Positions ({company.offers.length})</h4>
                    <div className="flex flex-wrap gap-2">
                      {company.offers.map((offer, i) => (
                        <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-gray-100">
                          <Briefcase className="w-3.5 h-3.5 text-[#8B5CF6]" />
                          <span className="text-sm font-medium text-gray-900">{offer.role}</span>
                          <Badge variant="outline" className="border-gray-200 text-gray-400 text-xs">{offer.type}</Badge>
                          <span className="text-xs text-emerald-500 font-medium">{offer.stipend}</span>
                          <span className="text-xs text-gray-400">{offer.openings} openings</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Culture Tags */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    {company.culture.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="border-emerald-200 text-emerald-500 bg-emerald-50 text-xs">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Company Detail Dialog */}
      <Dialog open={!!selectedCompany} onOpenChange={() => setSelectedCompany(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto bg-white">
          {selectedCompany && (
            <>
              <DialogHeader>
                <div className="flex items-start gap-4">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-2xl shrink-0"
                    style={{ backgroundColor: `${logoColors[selectedCompany.logo]}15`, color: logoColors[selectedCompany.logo] }}
                  >
                    {selectedCompany.logo}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <DialogTitle className="text-xl font-bold text-gray-900">{selectedCompany.company}</DialogTitle>
                      {selectedCompany.featured && (
                        <Badge className="bg-amber-50 text-amber-600 border-amber-200" variant="outline">
                          <Star className="w-3 h-3 mr-1 fill-amber-400 text-amber-400" /> Featured
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{selectedCompany.industry} • {selectedCompany.employees} employees</p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        <span className="text-sm font-semibold text-gray-900">{selectedCompany.rating}/5</span>
                      </div>
                      <span className="text-xs text-gray-400 flex items-center gap-1"><MapPin className="w-3 h-3" /> {selectedCompany.location}</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1"><Globe className="w-3 h-3" /> {selectedCompany.website}</span>
                    </div>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* About */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">About {selectedCompany.company}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{selectedCompany.description}</p>
                </div>

                {/* Culture */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Company Culture</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCompany.culture.map((tag) => (
                      <Badge key={tag} variant="outline" className="border-emerald-200 text-emerald-500 bg-emerald-50">{tag}</Badge>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Open Positions */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-[#8B5CF6]" /> Open Positions ({selectedCompany.offers.length})
                  </h4>
                  <div className="space-y-4">
                    {selectedCompany.offers.map((offer, i) => (
                      <div key={i} className="p-4 rounded-xl bg-gray-50 border border-gray-100 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h5 className="text-base font-semibold text-gray-900">{offer.role}</h5>
                            <p className="text-sm text-gray-500 mt-1">{offer.description}</p>
                          </div>
                          <Badge variant="outline" className="border-gray-200 text-gray-500 shrink-0">{offer.type}</Badge>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                          <div className="flex items-center gap-1.5 text-xs text-gray-500">
                            <DollarSign className="w-3.5 h-3.5 text-emerald-500" /> {offer.stipend}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-gray-500">
                            <Clock className="w-3.5 h-3.5 text-blue-500" /> {offer.duration}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-gray-500">
                            <Users className="w-3.5 h-3.5 text-[#8B5CF6]" /> {offer.openings} openings
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-red-500">
                            <Calendar className="w-3.5 h-3.5" /> Deadline: {offer.deadline}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {offer.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="border-[#8B5CF6]/20 text-[#8B5CF6] bg-[#8B5CF6]/5 text-xs">{skill}</Badge>
                          ))}
                        </div>

                        <div>
                          <h6 className="text-xs font-semibold text-gray-500 mb-1.5">Benefits & Perks</h6>
                          <div className="flex flex-wrap gap-2">
                            {offer.benefits.map((benefit, j) => (
                              <div key={j} className="flex items-center gap-1 text-xs text-gray-600 bg-amber-50 border border-amber-100 rounded-full px-2.5 py-1">
                                <Award className="w-3 h-3 text-amber-500" /> {benefit}
                              </div>
                            ))}
                          </div>
                        </div>

                        <Button size="sm" className="bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:from-[#7C3AED] hover:to-[#5B21B6] text-white">
                          Apply Now <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Hiring Process */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#FFB800]" /> Hiring Process
                  </h4>
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedCompany.hiringProcess.map((step, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-gray-100">
                          <div className="w-5 h-5 rounded-full bg-[#8B5CF6]/10 flex items-center justify-center text-xs font-bold text-[#8B5CF6]">{i + 1}</div>
                          <span className="text-sm text-gray-700">{step}</span>
                        </div>
                        {i < selectedCompany.hiringProcess.length - 1 && (
                          <span className="text-gray-300">→</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Reviews */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Star className="w-4 h-4 text-[#FFB800]" /> Intern Reviews
                  </h4>
                  <div className="space-y-3">
                    {selectedCompany.reviews.map((review, i) => (
                      <div key={i} className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-900">{review.author}</span>
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, j) => (
                              <Star key={j} className={`w-3 h-3 ${j < review.rating ? "text-amber-400 fill-amber-400" : "text-gray-200"}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 italic">"{review.text}"</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    onClick={() => toggleFavorite(selectedCompany.id)}
                    className={favorites.includes(selectedCompany.id)
                      ? "border-red-200 text-red-500 bg-red-50 hover:bg-red-100"
                      : "border-gray-200 text-gray-500 hover:text-red-500 !bg-transparent"
                    }
                  >
                    <Heart className={`w-4 h-4 mr-1.5 ${favorites.includes(selectedCompany.id) ? "fill-current" : ""}`} />
                    {favorites.includes(selectedCompany.id) ? "Favorited" : "Add to Favorites"}
                  </Button>
                  <Button variant="outline" className="border-gray-200 text-gray-500 hover:bg-gray-50 !bg-transparent">
                    <Globe className="w-4 h-4 mr-1.5" /> Visit Website
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}