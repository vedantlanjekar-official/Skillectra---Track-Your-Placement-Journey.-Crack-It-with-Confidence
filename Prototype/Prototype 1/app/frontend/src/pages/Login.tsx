import { Link, useNavigate } from "react-router-dom";
import { Zap, Mail, Lock, Chrome, Linkedin, ArrowRight, Eye, EyeOff, Star, CheckCircle, Phone, GraduationCap, Github, User, Building2, Globe, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";

const LOGIN_BG = "https://mgx-backend-cdn.metadl.com/generate/images/541329/2026-03-06/a2673b02-8194-4bec-a502-5949ba8cb57c.png";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState<"student" | "company">("student");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userType === "student") {
      navigate("/dashboard");
    } else {
      navigate("/company/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - 70% */}
      <div className="hidden lg:flex lg:w-[70%] relative overflow-hidden items-center justify-center">
        <img src={LOGIN_BG} alt="Background" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/80 via-[#6D28D9]/60 to-[#4C1D95]/80" />
        <div className="absolute top-10 left-10 w-40 h-40 border border-white/10 rounded-full" />
        <div className="absolute bottom-20 right-20 w-60 h-60 border border-white/5 rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-[#06D6A0] rounded-full animate-pulse" />
        <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-[#FCD34D] rounded-full animate-pulse" />

        <div className="relative z-10 flex flex-col items-center text-center max-w-2xl px-16 space-y-10">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <span className="text-3xl font-bold text-white">Skillectra</span>
          </Link>

          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm text-white/90 font-medium">
              <Star className="w-4 h-4 text-[#FCD34D]" /> Trusted by 10,000+ students & 500+ companies
            </div>
            <h2 className="text-5xl font-bold leading-tight text-white">
              {userType === "student" ? (
                <>Your Placement Journey <span className="text-[#06D6A0]">Starts Here</span></>
              ) : (
                <>Find Top Talent <span className="text-[#06D6A0]">Effortlessly</span></>
              )}
            </h2>
            <p className="text-xl text-white/70 max-w-lg mx-auto leading-relaxed">
              {userType === "student"
                ? "AI-powered resume scoring, internship tracking & interview feedback in one intelligent dashboard."
                : "AI-powered candidate screening, skill analytics & smart shortlisting for efficient hiring."}
            </p>
          </div>

          <div className="space-y-3 w-full max-w-md">
            {userType === "student" ? (
              [
                { text: "Unified Readiness Score", sub: "Track your entire placement journey with one score" },
                { text: "AI Resume Optimization", sub: "Get ATS-ready with intelligent suggestions" },
                { text: "Smart Internship Matching", sub: "Find opportunities matched to your profile" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 text-left">
                  <CheckCircle className="w-5 h-5 text-[#06D6A0] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-white font-semibold">{item.text}</p>
                    <p className="text-white/50 text-sm mt-0.5">{item.sub}</p>
                  </div>
                </div>
              ))
            ) : (
              [
                { text: "Candidate Intelligence", sub: "Deep analytics on every applicant's profile" },
                { text: "Smart Shortlisting Engine", sub: "AI-ranked candidates by custom criteria" },
                { text: "Skill Heatmap Analytics", sub: "Identify talent clusters and skill gaps" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 text-left">
                  <CheckCircle className="w-5 h-5 text-[#06D6A0] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-white font-semibold">{item.text}</p>
                    <p className="text-white/50 text-sm mt-0.5">{item.sub}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="flex items-center gap-12">
            {(userType === "student"
              ? [
                  { num: "10K+", label: "Active Students" },
                  { num: "85%", label: "Placement Rate" },
                  { num: "500+", label: "Companies" },
                ]
              : [
                  { num: "500+", label: "Companies" },
                  { num: "50K+", label: "Candidates Screened" },
                  { num: "92%", label: "Hiring Efficiency" },
                ]
            ).map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-bold text-white">{stat.num}</p>
                <p className="text-sm text-white/50 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - 30% */}
      <div className="flex-1 lg:w-[30%] flex items-center justify-center p-6 bg-white overflow-y-auto">
        <div className="w-full max-w-sm space-y-5">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 justify-center mb-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] bg-clip-text text-transparent">Skillectra</span>
          </div>

          {/* User Type Toggle */}
          <div className="flex rounded-xl bg-gray-100 p-1">
            <button
              onClick={() => { setUserType("student"); setIsLogin(true); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                userType === "student" ? "bg-white text-[#8B5CF6] shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <GraduationCap className="w-4 h-4" /> Student
            </button>
            <button
              onClick={() => { setUserType("company"); setIsLogin(true); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                userType === "company" ? "bg-white text-[#8B5CF6] shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <Building2 className="w-4 h-4" /> Company
            </button>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-gray-900">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-gray-500 text-sm">
              {userType === "student"
                ? (isLogin ? "Sign in to continue your placement journey" : "Start your intelligent placement preparation")
                : (isLogin ? "Sign in to your company recruitment portal" : "Register your company on Skillectra")}
            </p>
          </div>

          <Card className="bg-white border-gray-200 shadow-sm">
            <CardContent className="p-5 space-y-4">
              {/* Social Login */}
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900 text-sm">
                  <Chrome className="w-4 h-4 mr-2" /> Google
                </Button>
                <Button variant="outline" className="border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900 text-sm">
                  <Linkedin className="w-4 h-4 mr-2" /> LinkedIn
                </Button>
              </div>

              <div className="flex items-center gap-3">
                <Separator className="flex-1 bg-gray-200" />
                <span className="text-xs text-gray-400">or</span>
                <Separator className="flex-1 bg-gray-200" />
              </div>

              <form className="space-y-3" onSubmit={handleSubmit}>
                {/* Student Sign Up Fields */}
                {!isLogin && userType === "student" && (
                  <>
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-600 font-medium">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input placeholder="John Doe" className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 pl-10 focus:border-[#8B5CF6] h-9 text-sm" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-600 font-medium">College Name</Label>
                      <div className="relative">
                        <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input placeholder="IIT Delhi" className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 pl-10 focus:border-[#8B5CF6] h-9 text-sm" />
                      </div>
                    </div>
                  </>
                )}

                {/* Company Sign Up Fields */}
                {!isLogin && userType === "company" && (
                  <>
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-600 font-medium">Company Name</Label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input placeholder="Acme Corp" className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 pl-10 focus:border-[#8B5CF6] h-9 text-sm" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-600 font-medium">Industry</Label>
                      <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input placeholder="Technology / Fintech / E-commerce" className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 pl-10 focus:border-[#8B5CF6] h-9 text-sm" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-600 font-medium">Company Website</Label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input placeholder="https://company.com" className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 pl-10 focus:border-[#8B5CF6] h-9 text-sm" />
                      </div>
                    </div>
                  </>
                )}

                {/* Email */}
                <div className="space-y-1">
                  <Label className="text-xs text-gray-600 font-medium">
                    {userType === "company" ? "Work Email" : "Email ID"}
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      type="email"
                      placeholder={userType === "company" ? "recruiter@company.com" : "you@college.edu"}
                      className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 pl-10 focus:border-[#8B5CF6] h-9 text-sm"
                    />
                  </div>
                </div>

                {/* Student-only sign up fields */}
                {!isLogin && userType === "student" && (
                  <>
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-600 font-medium">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input type="tel" placeholder="+91-9876543210" className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 pl-10 focus:border-[#8B5CF6] h-9 text-sm" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-600 font-medium">LinkedIn Profile</Label>
                      <div className="relative">
                        <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input placeholder="linkedin.com/in/johndoe" className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 pl-10 focus:border-[#8B5CF6] h-9 text-sm" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-600 font-medium">GitHub Profile</Label>
                      <div className="relative">
                        <Github className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input placeholder="github.com/johndoe" className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 pl-10 focus:border-[#8B5CF6] h-9 text-sm" />
                      </div>
                    </div>
                  </>
                )}

                {/* Company sign up phone */}
                {!isLogin && userType === "company" && (
                  <div className="space-y-1">
                    <Label className="text-xs text-gray-600 font-medium">HR Contact Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input type="tel" placeholder="+91-9876543210" className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 pl-10 focus:border-[#8B5CF6] h-9 text-sm" />
                    </div>
                  </div>
                )}

                {/* Password */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs text-gray-600 font-medium">Password</Label>
                    {isLogin && (
                      <button type="button" className="text-xs text-[#8B5CF6] hover:text-[#7C3AED] transition-colors font-medium">Forgot?</button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 pl-10 pr-10 focus:border-[#8B5CF6] h-9 text-sm"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <Button type="submit" className="w-full bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:from-[#7C3AED] hover:to-[#5B21B6] text-white mt-1 shadow-lg shadow-[#8B5CF6]/25 h-10">
                  {isLogin ? "Sign In" : "Create Account"} <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </CardContent>
          </Card>

          <p className="text-center text-xs text-gray-500">
            {isLogin ? "New User? " : "Already have an account? "}
            <button onClick={() => setIsLogin(!isLogin)} className="text-[#8B5CF6] hover:text-[#7C3AED] font-semibold transition-colors">
              {isLogin ? "Create Profile" : "Sign In"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}