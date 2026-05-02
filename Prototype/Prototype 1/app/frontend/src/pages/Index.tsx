import { Link } from "react-router-dom";
import {
  FileText,
  Mic,
  Briefcase,
  Target,
  Brain,
  BarChart3,
  CheckCircle,
  ArrowRight,
  Zap,
  TrendingUp,
  Shield,
  Star,
  Mail,
  Phone,
  MapPin,
  Globe,
  Quote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const HERO_DASHBOARD = "https://mgx-backend-cdn.metadl.com/generate/images/541329/2026-03-06/5696df62-481e-4ee9-906d-7ab84951f677.png";
const HERO_STUDENT = "https://mgx-backend-cdn.metadl.com/generate/images/541329/2026-03-06/7c803c7a-6acb-4a28-b58f-06de8a54d689.png";

const problems = [
  {
    icon: Target,
    title: "Scattered Preparation Tracking",
    desc: "Students manage resumes, mock tests, and applications across different platforms without a unified view.",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/541329/2026-03-06/67abac2d-796a-4297-9cf2-1d5c3f0cc805.png",
  },
  {
    icon: BarChart3,
    title: "Lack of Clear Readiness Indicator",
    desc: "No measurable way to know how prepared they are for placements.",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/541329/2026-03-06/5b462e40-a5e7-444f-a9b2-ab53142e71b0.png",
  },
  {
    icon: FileText,
    title: "Weak Resume Optimization",
    desc: "Resumes often fail ATS screening due to missing keywords and structure issues.",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/541329/2026-03-06/99ab34c0-b32b-4be2-aaee-2f99d549e014.png",
  },
  {
    icon: Briefcase,
    title: "Unstructured Internship Applications",
    desc: "Students lose track of applied internships and follow-ups.",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/541329/2026-03-06/678926ea-3ee5-482b-bd6c-36f80da4a424.png",
  },
  {
    icon: Mic,
    title: "Poor Interview Feedback Loop",
    desc: "No data-driven analysis of mock interview performance trends.",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/541329/2026-03-06/77baa959-012c-4df3-b04f-6136d1fa9ccd.png",
  },
  {
    icon: Brain,
    title: "Unidentified Skill Gaps",
    desc: "Students don't know what skills they lack for their target role.",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/541329/2026-03-06/7fc0ce7d-b766-4173-944f-68a9349877f4.png",
  },
];

const steps = [
  { num: "01", title: "Profile Setup & Goal Selection", desc: "Students input academic details, target roles, and skills.", color: "#8B5CF6" },
  { num: "02", title: "Resume & Skill Analysis", desc: "AI evaluates resume strength and maps skills to job requirements.", color: "#3B82F6" },
  { num: "03", title: "Smart Internship Matching", desc: "System recommends internships based on skill match percentage.", color: "#06D6A0" },
  { num: "04", title: "Performance Tracking", desc: "Mock interview scores and application status are monitored.", color: "#F59E0B" },
  { num: "05", title: "Skill Gap Insights & Action Plan", desc: "AI suggests improvements, resources, and practice tasks.", color: "#EF4444" },
];

const features = [
  {
    icon: Target,
    title: "Unified Placement Readiness Score",
    desc: "One score to track your entire placement journey.",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/541329/2026-03-06/b368709d-cfac-43f3-b30f-d1fe92bcfaad.png",
  },
  {
    icon: FileText,
    title: "AI-Powered Resume ATS Scoring",
    desc: "Get your resume scored and optimized for ATS systems.",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/541329/2026-03-06/2a09fcfa-c2ef-44f8-baf0-87e69017cd60.png",
  },
  {
    icon: BarChart3,
    title: "Interview Performance Analytics",
    desc: "Track mock interview scores and improvement trends.",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/541329/2026-03-06/16637773-3139-4c70-9781-9362f2d92122.png",
  },
  {
    icon: CheckCircle,
    title: "Kanban Application Tracking",
    desc: "Visual board to manage all your applications.",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/541329/2026-03-06/6ea21e30-bce3-4ad8-9c02-8cd7729d010d.png",
  },
  {
    icon: Brain,
    title: "Intelligent Skill Gap Radar",
    desc: "Identify and bridge skill gaps with AI analysis.",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/541329/2026-03-06/93bd9445-4756-4802-81e1-4451f9e17891.png",
  },
  {
    icon: Briefcase,
    title: "Smart Internship Match System",
    desc: "Find internships matched to your skill profile.",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/541329/2026-03-06/5c8a7e01-f9cc-4d4d-ae72-129154fd34ce.png",
  },
];

const whyUs = [
  { icon: Zap, title: "Clarity Over Confusion", desc: "Track everything in one dashboard instead of juggling multiple tools." },
  { icon: TrendingUp, title: "Data-Driven Preparation", desc: "Know exactly where you stand with measurable scores." },
  { icon: Shield, title: "Smarter Applications", desc: "Apply strategically based on match percentage." },
  { icon: Star, title: "Continuous Improvement Loop", desc: "Improve resumes, skills, and interviews with AI insights." },
  { icon: ArrowRight, title: "Higher Placement Probability", desc: "Structured preparation increases success rate." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] bg-clip-text text-transparent">
              Skillectra
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-600">
            <a href="#features" className="hover:text-[#8B5CF6] transition-colors font-medium">Features</a>
            <a href="#how-it-works" className="hover:text-[#8B5CF6] transition-colors font-medium">How it Works</a>
            <a href="#why-us" className="hover:text-[#8B5CF6] transition-colors font-medium">Why Us</a>
            <a href="#contact" className="hover:text-[#8B5CF6] transition-colors font-medium">Contact</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" className="text-gray-600 hover:text-[#8B5CF6] hover:bg-[#8B5CF6]/5">
                Login
              </Button>
            </Link>
            <Link to="/login">
              <Button className="bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:from-[#7C3AED] hover:to-[#5B21B6] text-white shadow-lg shadow-[#8B5CF6]/25">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative bg-gradient-to-b from-[#F5F3FF] to-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#06D6A0]/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 text-sm text-[#7C3AED] font-medium">
              <Star className="w-4 h-4" /> AI-Powered Placement Preparation
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] bg-clip-text text-transparent">Skillectra</span>
              {" "}— Track Your Placement Journey.{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#06D6A0] bg-clip-text text-transparent">
                Crack It with Confidence.
              </span>
            </h1>
            <p className="text-lg text-gray-500 max-w-lg">
              AI-powered resume scoring, internship tracking & interview feedback in one intelligent dashboard.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/login">
                <Button size="lg" className="bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:from-[#7C3AED] hover:to-[#5B21B6] text-white px-8 text-base shadow-lg shadow-[#8B5CF6]/25">
                  🚀 Get Started <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <a href="#features">
                <Button size="lg" variant="outline" className="border-gray-200 text-gray-700 hover:border-[#8B5CF6] hover:text-[#8B5CF6] px-8 text-base !bg-transparent">
                  🔍 Explore Features
                </Button>
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/10 to-transparent rounded-2xl blur-2xl" />
            <img
              src={HERO_DASHBOARD}
              alt="Dashboard Preview"
              className="relative rounded-2xl border border-gray-200 shadow-2xl shadow-[#8B5CF6]/10 w-full"
            />
          </div>
        </div>
      </section>

      {/* 3 Key Feature Cards */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            { icon: FileText, title: "Resume Score Analyzer", desc: "AI-powered ATS scoring with actionable improvement suggestions.", color: "#8B5CF6" },
            { icon: Mic, title: "Interview Intelligence", desc: "Track mock performance, communication, and confidence scores.", color: "#06D6A0" },
            { icon: Briefcase, title: "Internship Tracker", desc: "Smart matching and application management in one place.", color: "#3B82F6" },
          ].map((item, i) => (
            <Card key={i} className="bg-white border-gray-100 shadow-lg shadow-gray-100/50 hover:shadow-xl hover:shadow-[#8B5CF6]/10 transition-all duration-300 hover:-translate-y-1 group">
              <CardContent className="p-8 space-y-4">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: `${item.color}12` }}>
                  <item.icon className="w-7 h-7" style={{ color: item.color }} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Problems We Solve */}
      <section className="py-20 px-6 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm text-[#EF4444] font-semibold uppercase tracking-wider">Challenges</span>
            <h2 className="text-4xl font-bold mt-3 text-gray-900">Problems We Solve</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Students face numerous challenges during placement preparation. We address all of them.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {problems.map((p, i) => (
              <Card key={i} className="bg-white border-gray-100 shadow-md hover:shadow-lg hover:border-[#EF4444]/20 transition-all duration-300 overflow-hidden group">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#EF4444]/10 flex items-center justify-center shrink-0">
                      <p.icon className="w-5 h-5 text-[#EF4444]" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">{p.title}</h3>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Horizontal Flow */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm text-[#8B5CF6] font-semibold uppercase tracking-wider">Process</span>
            <h2 className="text-4xl font-bold mt-3 text-gray-900">How Our System Works</h2>
          </div>
          {/* Horizontal scrollable flow */}
          <div className="relative">
            {/* Connection line */}
            <div className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] via-[#06D6A0] via-[#F59E0B] to-[#EF4444] opacity-30" />
            <div className="flex overflow-x-auto gap-4 pb-4 lg:overflow-visible lg:gap-0 lg:justify-between">
              {steps.map((s, i) => (
                <div key={i} className="relative flex-shrink-0 w-56 lg:w-auto lg:flex-1 text-center space-y-4 group px-3">
                  {/* Step circle */}
                  <div
                    className="w-14 h-14 mx-auto rounded-full flex items-center justify-center shadow-lg relative z-10 transition-transform group-hover:scale-110"
                    style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}CC)` }}
                  >
                    <span className="text-lg font-bold text-white">{s.num}</span>
                  </div>
                  {/* Arrow connector for desktop */}
                  {i < 4 && (
                    <div className="hidden lg:block absolute top-7 -right-2 z-20">
                      <ArrowRight className="w-5 h-5 text-gray-300" />
                    </div>
                  )}
                  <Card className="bg-white border-gray-100 shadow-md hover:shadow-lg transition-all duration-300 mx-auto">
                    <CardContent className="p-5 space-y-2">
                      <h3 className="text-sm font-bold text-gray-900">{s.title}</h3>
                      <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* USP & Key Features with Images */}
      <section id="features" className="py-20 px-6 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm text-[#06D6A0] font-semibold uppercase tracking-wider">Features</span>
            <h2 className="text-4xl font-bold mt-3 text-gray-900">USP & Key Features</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <Card key={i} className="bg-white border-gray-100 shadow-md hover:shadow-xl hover:border-[#8B5CF6]/20 transition-all duration-300 hover:-translate-y-1 overflow-hidden group">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={f.image}
                    alt={f.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6]/10 to-[#06D6A0]/10 flex items-center justify-center shrink-0">
                      <f.icon className="w-5 h-5 text-[#8B5CF6]" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">{f.title}</h3>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why You Should Use */}
      <section id="why-us" className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm text-[#8B5CF6] font-semibold uppercase tracking-wider">Benefits</span>
            <h2 className="text-4xl font-bold mt-3 mb-10 text-gray-900">Why You Should Use Skillectra</h2>
            <div className="space-y-6">
              {whyUs.map((w, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-[#8B5CF6]/10 flex items-center justify-center group-hover:bg-[#8B5CF6]/20 transition-colors">
                    <w.icon className="w-5 h-5 text-[#8B5CF6]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{w.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#06D6A0]/10 to-transparent rounded-2xl blur-2xl" />
            <img
              src={HERO_STUDENT}
              alt="Student Success"
              className="relative rounded-2xl border border-gray-200 shadow-2xl w-full"
            />
          </div>
        </div>
      </section>

      {/* Innovative Quote Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9]" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.2) 0%, transparent 50%)" }} />
        </div>
        {/* Floating decorative elements */}
        <div className="absolute top-8 left-8 w-20 h-20 border border-white/10 rounded-full" />
        <div className="absolute bottom-8 right-12 w-32 h-32 border border-white/10 rounded-full" />
        <div className="absolute top-1/2 left-1/4 w-3 h-3 bg-[#06D6A0] rounded-full animate-pulse" />
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-white/40 rounded-full animate-pulse" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm mb-8">
            <Quote className="w-8 h-8 text-white" />
          </div>
          <blockquote className="text-3xl lg:text-4xl font-bold leading-relaxed text-white">
            Success in placements is not luck — it's{" "}
            <span className="text-[#06D6A0] underline decoration-[#06D6A0]/30 decoration-4 underline-offset-8">
              measured preparation
            </span>{" "}
            backed by{" "}
            <span className="text-[#FCD34D] underline decoration-[#FCD34D]/30 decoration-4 underline-offset-8">
              intelligent insights.
            </span>
          </blockquote>
          <div className="mt-10 flex items-center justify-center gap-4">
            <div className="w-12 h-0.5 bg-white/30 rounded-full" />
            <div className="w-3 h-3 rounded-full bg-[#06D6A0]" />
            <div className="w-12 h-0.5 bg-white/30 rounded-full" />
          </div>
          <p className="mt-6 text-white/70 text-lg font-medium">— The Skillectra Philosophy</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm text-[#06D6A0] font-semibold uppercase tracking-wider">Get in Touch</span>
            <h2 className="text-4xl font-bold mt-3 text-gray-900">Contact Us</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Mail, label: "Email", value: "support@skillectra.com" },
              { icon: Phone, label: "Phone", value: "+91-9076027036" },
              { icon: Globe, label: "Website", value: "www.skillectra.com" },
              { icon: MapPin, label: "Location", value: "India" },
            ].map((c, i) => (
              <Card key={i} className="bg-white border-gray-100 shadow-md hover:shadow-lg hover:border-[#8B5CF6]/20 transition-all">
                <CardContent className="p-6 text-center space-y-3">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-[#8B5CF6]/10 flex items-center justify-center">
                    <c.icon className="w-6 h-6 text-[#8B5CF6]" />
                  </div>
                  <p className="text-sm text-gray-500">{c.label}</p>
                  <p className="text-gray-900 font-medium">{c.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-gray-600">Skillectra</span>
          </div>
          <p className="text-sm text-gray-400">© 2026 Skillectra. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}