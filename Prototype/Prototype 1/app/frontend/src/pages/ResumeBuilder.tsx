import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  FileText,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Edit3,
  Plus,
  Trash2,
  Star,
  Target,
  Zap,
  TrendingUp,
  Upload,
  FileUp,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState, useRef } from "react";

interface ResumeSection {
  id: string;
  title: string;
  content: string;
}

interface AnalysisResult {
  score: number;
  keywordMatch: number;
  recruiterImpact: number;
  errors: Array<{ type: string; text: string; detail: string }>;
  suggestions: Array<{ type: string; text: string; detail: string }>;
  missingKeywords: string[];
  verbOptimizations: Array<{ weak: string; strong: string }>;
  strengths: string[];
}

const initialSections: ResumeSection[] = [
  { id: "summary", title: "Professional Summary", content: "Motivated Computer Science student with strong foundations in data structures, algorithms, and web development. Seeking SDE roles at top tech companies." },
  { id: "skills", title: "Technical Skills", content: "Languages: Python, Java, JavaScript, C++\nFrameworks: React, Node.js, Express\nDatabases: MongoDB, PostgreSQL\nTools: Git, Docker, AWS" },
  { id: "project1", title: "Project: E-Commerce Platform", content: "Built a full-stack e-commerce platform using MERN stack.\n• Implemented user authentication with JWT\n• Integrated Stripe payment gateway\n• Deployed on AWS EC2 with 99.9% uptime" },
  { id: "project2", title: "Project: ML Sentiment Analyzer", content: "Developed a sentiment analysis tool using Python and NLP.\n• Trained model on 50K+ reviews dataset\n• Achieved 89% accuracy using BERT\n• Built REST API for real-time predictions" },
  { id: "experience", title: "Internship: TechCorp", content: "Software Engineering Intern (Jun 2025 - Aug 2025)\n• Developed RESTful APIs serving 10K+ daily requests\n• Reduced page load time by 40% through optimization\n• Collaborated with a team of 5 engineers" },
];

const defaultAnalysis: AnalysisResult = {
  score: 78,
  keywordMatch: 72,
  recruiterImpact: 85,
  errors: [
    { type: "error", text: "Resume exceeds recommended 1-page length", detail: "Most recruiters spend only 6-7 seconds on initial resume screening. A concise 1-page resume increases your chances of being shortlisted. Consider removing less relevant experiences and consolidating bullet points. Focus on your top 2-3 most impactful projects." },
    { type: "error", text: "Missing contact information section", detail: "Your resume should include: Full Name, Phone Number, Email, LinkedIn URL, GitHub URL, and Location (City, State). Place this at the top of your resume in a clean header format." },
  ],
  suggestions: [
    { type: "warning", text: "Add System Design, CI/CD, and Agile keywords", detail: "These keywords appear in 78% of SDE job descriptions. Add them naturally: mention CI/CD pipelines you've used (GitHub Actions, Jenkins), Agile methodologies (Scrum sprints, standups), and any system design decisions you've made in projects." },
    { type: "warning", text: "Project 2 lacks measurable business impact", detail: "Instead of just stating '89% accuracy', quantify the business impact: 'Achieved 89% accuracy, enabling automated processing of 1000+ reviews/hour, reducing manual review time by 60%'. Always tie technical achievements to business outcomes." },
    { type: "warning", text: "Add more action verbs to experience section", detail: "Replace passive phrases with strong action verbs. Instead of 'Was responsible for API development', use 'Engineered and deployed RESTful APIs'. Strong verbs: Architected, Spearheaded, Orchestrated, Optimized, Streamlined, Pioneered." },
    { type: "success", text: "Strong action verbs detected (Built, Developed, Implemented)", detail: "Great job using impactful action verbs! Continue using verbs like: Engineered, Architected, Spearheaded, Optimized, Streamlined. These verbs demonstrate leadership and technical ownership." },
    { type: "success", text: "Quantifiable achievements present (40%, 10K+, 99.9%)", detail: "Excellent use of metrics! Numbers catch recruiter attention. Consider adding more: team size, project timeline, cost savings, performance improvements, user growth metrics." },
    { type: "success", text: "Contact information properly formatted", detail: "Your contact details are well-organized and easy to find. This helps ATS systems parse your information correctly." },
  ],
  missingKeywords: ["System Design", "CI/CD", "Agile", "Microservices", "Redis", "GraphQL", "Kubernetes", "TypeScript", "Testing"],
  verbOptimizations: [
    { weak: "Worked on", strong: "Engineered" },
    { weak: "Helped with", strong: "Spearheaded" },
    { weak: "Was responsible for", strong: "Orchestrated" },
    { weak: "Made improvements to", strong: "Optimized" },
  ],
  strengths: [
    "Clear project descriptions with technical stack mentioned",
    "Good use of bullet points for readability",
    "Relevant internship experience included",
    "Skills section is well-categorized",
  ],
};

export default function ResumeBuilderPage() {
  const [sections, setSections] = useState(initialSections);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [expandedInsight, setExpandedInsight] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file.name);
      setIsAnalyzing(true);
      setAnalysis(null);
      // Simulate AI analysis
      setTimeout(() => {
        setIsAnalyzing(false);
        setAnalysis(defaultAnalysis);
      }, 2500);
    }
  };

  const handleAnalyzeExisting = () => {
    setIsAnalyzing(true);
    setAnalysis(null);
    setUploadedFile("Current Resume");
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysis(defaultAnalysis);
    }, 2500);
  };

  const handleContentChange = (id: string, newContent: string) => {
    setSections(sections.map((s) => (s.id === id ? { ...s, content: newContent } : s)));
  };

  const currentAnalysis = analysis || defaultAnalysis;

  return (
    <DashboardLayout title="Resume Builder" subtitle="Optimize your resume with AI-powered insights">
      {/* Upload Section */}
      <Card className="bg-white border-gray-100 shadow-sm mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div
              className="flex-1 border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:border-[#8B5CF6]/40 hover:bg-[#8B5CF6]/5 transition-all cursor-pointer group"
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                className="hidden"
                onChange={handleFileUpload}
              />
              <div className="w-16 h-16 mx-auto rounded-2xl bg-[#8B5CF6]/10 flex items-center justify-center mb-4 group-hover:bg-[#8B5CF6]/20 transition-colors">
                <Upload className="w-8 h-8 text-[#8B5CF6]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Upload Your Resume</h3>
              <p className="text-sm text-gray-500 mb-3">Drag & drop or click to upload PDF, DOC, DOCX, or TXT</p>
              {uploadedFile && (
                <div className="inline-flex items-center gap-2 bg-[#8B5CF6]/10 text-[#8B5CF6] px-4 py-2 rounded-full text-sm font-medium">
                  <FileUp className="w-4 h-4" /> {uploadedFile}
                </div>
              )}
            </div>
            <div className="text-center space-y-3">
              <p className="text-sm text-gray-400">or</p>
              <Button
                onClick={handleAnalyzeExisting}
                className="bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:from-[#7C3AED] hover:to-[#5B21B6] text-white shadow-lg shadow-[#8B5CF6]/25"
                disabled={isAnalyzing}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                {isAnalyzing ? "Analyzing..." : "Analyze Current Resume"}
              </Button>
            </div>
          </div>

          {/* Analysis Progress */}
          {isAnalyzing && (
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full border-2 border-[#8B5CF6] border-t-transparent animate-spin" />
                <p className="text-sm text-gray-600">AI is analyzing your resume...</p>
              </div>
              <Progress value={65} className="h-2 bg-gray-100" />
              <div className="flex gap-4 text-xs text-gray-400">
                <span className="text-[#06D6A0]">✓ Parsing content</span>
                <span className="text-[#8B5CF6]">⟳ Checking ATS compatibility</span>
                <span>○ Generating suggestions</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Left Panel - Editor */}
        <div className="lg:col-span-3 space-y-4">
          {/* Score Panel */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[
              { label: "ATS Score", score: currentAnalysis.score, color: "#8B5CF6", icon: Target },
              { label: "Keyword Match", score: currentAnalysis.keywordMatch, suffix: "%", color: "#FFB800", icon: Zap },
              { label: "Recruiter Impact", score: currentAnalysis.recruiterImpact, color: "#06D6A0", icon: Star },
            ].map((item, i) => (
              <Card key={i} className="bg-white border-gray-100 shadow-sm">
                <CardContent className="p-4 text-center">
                  <item.icon className="w-5 h-5 mx-auto mb-2" style={{ color: item.color }} />
                  <div className="text-2xl font-bold" style={{ color: item.color }}>
                    {item.score}{item.suffix || ""}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{item.label}</p>
                  <Progress value={item.score} className="h-1 mt-2 bg-gray-100" />
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Editable Sections */}
          {sections.map((section) => (
            <Card key={section.id} className="bg-white border-gray-100 shadow-sm hover:border-[#8B5CF6]/20 transition-all">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#8B5CF6]" />
                    {section.title}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditingId(editingId === section.id ? null : section.id)}
                      className="text-gray-400 hover:text-[#8B5CF6] hover:bg-[#8B5CF6]/5 h-8 w-8 p-0"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSections(sections.filter((s) => s.id !== section.id))}
                      className="text-gray-300 hover:text-red-500 hover:bg-red-50 h-8 w-8 p-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {editingId === section.id ? (
                  <Textarea
                    value={section.content}
                    onChange={(e) => handleContentChange(section.id, e.target.value)}
                    className="bg-gray-50 border-gray-200 text-gray-900 text-sm min-h-[120px] focus:border-[#8B5CF6]"
                  />
                ) : (
                  <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">{section.content}</p>
                )}
              </CardContent>
            </Card>
          ))}

          <Button
            variant="outline"
            className="w-full border-dashed border-gray-200 text-gray-500 hover:bg-[#8B5CF6]/5 hover:text-[#8B5CF6] hover:border-[#8B5CF6]/30 !bg-transparent"
            onClick={() =>
              setSections([
                ...sections,
                { id: `section-${Date.now()}`, title: "New Section", content: "Add your content here..." },
              ])
            }
          >
            <Plus className="w-4 h-4 mr-2" /> Add Section
          </Button>
        </div>

        {/* Right Panel - AI Insights */}
        <div className="lg:col-span-2 space-y-6">
          {/* Detailed Analysis */}
          {analysis && (
            <Card className="bg-white border-gray-100 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#8B5CF6]" /> AI Analysis Report
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[...analysis.errors, ...analysis.suggestions].map((insight, i) => (
                  <div key={i}>
                    <button
                      onClick={() => setExpandedInsight(expandedInsight === i ? null : i)}
                      className={`w-full flex items-start gap-3 p-3 rounded-lg transition-all text-left ${
                        insight.type === "success"
                          ? "bg-emerald-50 border border-emerald-100 hover:border-emerald-200"
                          : insight.type === "warning"
                          ? "bg-amber-50 border border-amber-100 hover:border-amber-200"
                          : "bg-red-50 border border-red-100 hover:border-red-200"
                      }`}
                    >
                      {insight.type === "success" ? (
                        <CheckCircle className="w-4 h-4 mt-0.5 shrink-0 text-emerald-500" />
                      ) : insight.type === "warning" ? (
                        <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-amber-500" />
                      ) : (
                        <XCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-500" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-700 font-medium">{insight.text}</p>
                      </div>
                      {expandedInsight === i ? (
                        <ChevronUp className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                      )}
                    </button>
                    {expandedInsight === i && (
                      <div className="mt-1 ml-7 p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <p className="text-sm text-gray-600 leading-relaxed">{insight.detail}</p>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Strengths */}
          {analysis && (
            <Card className="bg-white border-gray-100 shadow-sm">
              <CardHeader>
                <CardTitle className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" /> Strengths
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {analysis.strengths.map((s, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                    <span className="text-gray-600">{s}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Smart Insights (default view) */}
          {!analysis && (
            <Card className="bg-white border-gray-100 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#FFB800]" /> Smart Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {defaultAnalysis.suggestions.map((insight, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-3 p-3 rounded-lg ${
                      insight.type === "success"
                        ? "bg-emerald-50 border border-emerald-100"
                        : insight.type === "warning"
                        ? "bg-amber-50 border border-amber-100"
                        : "bg-red-50 border border-red-100"
                    }`}
                  >
                    {insight.type === "success" ? (
                      <CheckCircle className="w-4 h-4 mt-0.5 shrink-0 text-emerald-500" />
                    ) : insight.type === "warning" ? (
                      <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-amber-500" />
                    ) : (
                      <XCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-500" />
                    )}
                    <p className="text-sm text-gray-600">{insight.text}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Missing Keywords */}
          <Card className="bg-white border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-sm font-semibold text-gray-900">Missing Keywords</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {currentAnalysis.missingKeywords.map((kw) => (
                  <Badge key={kw} variant="outline" className="border-red-200 text-red-500 bg-red-50 text-xs">
                    {kw}
                  </Badge>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-3">
                <ArrowRight className="w-3 h-3 inline mr-1" />
                Add these keywords naturally to improve your ATS score by ~15 points
              </p>
            </CardContent>
          </Card>

          {/* Verb Optimization */}
          <Card className="bg-white border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-sm font-semibold text-gray-900">Verb Optimization</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {currentAnalysis.verbOptimizations.map((v, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <Badge variant="outline" className="border-red-200 text-red-500 bg-red-50 text-xs">
                    {v.weak}
                  </Badge>
                  <span className="text-gray-400">→</span>
                  <Badge variant="outline" className="border-emerald-200 text-emerald-500 bg-emerald-50 text-xs">
                    {v.strong}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}