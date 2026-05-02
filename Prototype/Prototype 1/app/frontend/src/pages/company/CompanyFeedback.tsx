import CompanyDashboardLayout from "@/components/CompanyDashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  MessageSquare, Star, FileText, Download, User, Calendar, Send, Plus,
  CheckCircle, Clock, ThumbsUp, ThumbsDown, AlertCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface FeedbackEntry {
  id: number; candidate: string; avatar: string; role: string; interviewer: string;
  date: string; rating: number; techRating: number; commRating: number; cultureRating: number;
  strengths: string; improvements: string; notes: string; recommendation: string;
}

const feedbackData: FeedbackEntry[] = [
  { id: 1, candidate: "Rahul Verma", avatar: "RV", role: "SDE Intern", interviewer: "Amit Patel", date: "Mar 4, 2026", rating: 4, techRating: 5, commRating: 4, cultureRating: 4, strengths: "Excellent DSA skills, clean code, strong system design thinking", improvements: "Could improve communication of complex ideas", notes: "Strong candidate for ML team. Consider for full-time conversion.", recommendation: "Strong Hire" },
  { id: 2, candidate: "Priya Sharma", avatar: "PS", role: "SDE Intern", interviewer: "Neha Gupta", date: "Mar 3, 2026", rating: 5, techRating: 4, commRating: 5, cultureRating: 5, strengths: "Outstanding communication, great project portfolio, team player", improvements: "DSA speed could be improved for competitive rounds", notes: "Perfect culture fit. Leadership potential.", recommendation: "Strong Hire" },
  { id: 3, candidate: "Karthik Nair", avatar: "KN", role: "Backend Intern", interviewer: "Amit Patel", date: "Mar 2, 2026", rating: 3, techRating: 4, commRating: 3, cultureRating: 3, strengths: "Good Java skills, understands microservices well", improvements: "Needs to work on communication and confidence", notes: "Technically sound but needs mentoring.", recommendation: "Hire" },
  { id: 4, candidate: "Arjun Reddy", avatar: "AR", role: "SDE Intern", interviewer: "Sanjay Mehta", date: "Mar 1, 2026", rating: 4, techRating: 5, commRating: 3, cultureRating: 4, strengths: "Exceptional Go skills, deep understanding of distributed systems", improvements: "Should work on explaining thought process during interviews", notes: "Great for platform team.", recommendation: "Hire" },
  { id: 5, candidate: "Sneha Patel", avatar: "SP", role: "Platform Intern", interviewer: "Neha Gupta", date: "Feb 28, 2026", rating: 2, techRating: 2, commRating: 3, cultureRating: 3, strengths: "Good communication, eager to learn", improvements: "Technical skills need significant improvement", notes: "Not ready for current role. Suggest reapplying next cycle.", recommendation: "No Hire" },
];

const recColors: Record<string, string> = {
  "Strong Hire": "border-emerald-200 text-emerald-600 bg-emerald-50",
  "Hire": "border-blue-200 text-blue-600 bg-blue-50",
  "No Hire": "border-red-200 text-red-600 bg-red-50",
  "Maybe": "border-amber-200 text-amber-600 bg-amber-50",
};

export default function CompanyFeedback() {
  const [feedback, setFeedback] = useState(feedbackData);
  const [showAdd, setShowAdd] = useState(false);
  const [newFeedback, setNewFeedback] = useState({
    candidate: "", role: "", interviewer: "", rating: 3, techRating: 3, commRating: 3, cultureRating: 3,
    strengths: "", improvements: "", notes: "", recommendation: "Hire",
  });

  const handleAddFeedback = () => {
    if (!newFeedback.candidate) { toast.error("Please enter candidate name"); return; }
    const entry: FeedbackEntry = {
      id: feedback.length + 1,
      candidate: newFeedback.candidate,
      avatar: newFeedback.candidate.split(" ").map((n) => n[0]).join("").slice(0, 2),
      role: newFeedback.role, interviewer: newFeedback.interviewer, date: "Mar 6, 2026",
      rating: newFeedback.rating, techRating: newFeedback.techRating, commRating: newFeedback.commRating,
      cultureRating: newFeedback.cultureRating, strengths: newFeedback.strengths,
      improvements: newFeedback.improvements, notes: newFeedback.notes, recommendation: newFeedback.recommendation,
    };
    setFeedback([entry, ...feedback]);
    setShowAdd(false);
    setNewFeedback({ candidate: "", role: "", interviewer: "", rating: 3, techRating: 3, commRating: 3, cultureRating: 3, strengths: "", improvements: "", notes: "", recommendation: "Hire" });
    toast.success("Feedback submitted successfully!");
  };

  const exportReport = () => {
    toast.success("Candidate report exported as PDF!");
  };

  return (
    <CompanyDashboardLayout title="Collaboration & Feedback" subtitle="Recruiter notes, interview feedback, and candidate reports">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Feedback", value: feedback.length, icon: MessageSquare, color: "#3B82F6" },
          { label: "Strong Hires", value: feedback.filter((f) => f.recommendation === "Strong Hire").length, icon: ThumbsUp, color: "#06D6A0" },
          { label: "No Hires", value: feedback.filter((f) => f.recommendation === "No Hire").length, icon: ThumbsDown, color: "#EF4444" },
          { label: "Avg Rating", value: (feedback.reduce((s, f) => s + f.rating, 0) / feedback.length).toFixed(1), icon: Star, color: "#F59E0B" },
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

      {/* Actions */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-semibold text-gray-900">Interview Feedback Entries</h3>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportReport} className="border-gray-200 text-gray-500 hover:text-[#3B82F6] !bg-transparent text-sm">
            <Download className="w-4 h-4 mr-1" /> Export Reports
          </Button>
          <Button onClick={() => setShowAdd(true)} className="bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] text-white text-sm">
            <Plus className="w-4 h-4 mr-1" /> Add Feedback
          </Button>
        </div>
      </div>

      {/* Feedback Cards */}
      <div className="space-y-4">
        {feedback.map((f) => (
          <Card key={f.id} className="bg-white border-gray-100 shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-sm font-bold text-white shrink-0">{f.avatar}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-base font-semibold text-gray-900">{f.candidate}</h4>
                      <p className="text-sm text-gray-500">{f.role} • Interviewed by {f.interviewer}</p>
                      <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5"><Calendar className="w-3 h-3" /> {f.date}</p>
                    </div>
                    <Badge variant="outline" className={`${recColors[f.recommendation]} shrink-0`}>{f.recommendation}</Badge>
                  </div>

                  <div className="grid grid-cols-4 gap-3 mt-4">
                    {[
                      { label: "Overall", value: f.rating, color: "#3B82F6" },
                      { label: "Technical", value: f.techRating, color: "#8B5CF6" },
                      { label: "Communication", value: f.commRating, color: "#06D6A0" },
                      { label: "Culture Fit", value: f.cultureRating, color: "#F59E0B" },
                    ].map((r) => (
                      <div key={r.label} className="text-center p-2 rounded-lg bg-gray-50">
                        <div className="flex items-center justify-center gap-0.5 mb-1">
                          {Array.from({ length: 5 }).map((_, j) => (
                            <Star key={j} className={`w-3 h-3 ${j < r.value ? "fill-current" : ""}`} style={{ color: j < r.value ? r.color : "#E5E7EB" }} />
                          ))}
                        </div>
                        <p className="text-xs text-gray-400">{r.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-100">
                      <p className="text-xs font-semibold text-emerald-600 mb-1 flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> Strengths</p>
                      <p className="text-xs text-emerald-700">{f.strengths}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-amber-50 border border-amber-100">
                      <p className="text-xs font-semibold text-amber-600 mb-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Areas for Improvement</p>
                      <p className="text-xs text-amber-700">{f.improvements}</p>
                    </div>
                  </div>

                  {f.notes && (
                    <div className="mt-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                      <p className="text-xs font-semibold text-gray-500 mb-1">📝 Recruiter Notes</p>
                      <p className="text-xs text-gray-600">{f.notes}</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Feedback Dialog */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowAdd(false)}>
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-gray-900">Add Interview Feedback</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs text-gray-600">Candidate Name *</Label>
                <Input value={newFeedback.candidate} onChange={(e) => setNewFeedback({ ...newFeedback, candidate: e.target.value })} placeholder="John Doe" className="bg-gray-50 border-gray-200 text-sm" />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-gray-600">Role</Label>
                <Input value={newFeedback.role} onChange={(e) => setNewFeedback({ ...newFeedback, role: e.target.value })} placeholder="SDE Intern" className="bg-gray-50 border-gray-200 text-sm" />
              </div>
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-gray-600">Interviewer</Label>
              <Input value={newFeedback.interviewer} onChange={(e) => setNewFeedback({ ...newFeedback, interviewer: e.target.value })} placeholder="Your name" className="bg-gray-50 border-gray-200 text-sm" />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[
                { key: "rating" as const, label: "Overall" },
                { key: "techRating" as const, label: "Technical" },
                { key: "commRating" as const, label: "Communication" },
                { key: "cultureRating" as const, label: "Culture Fit" },
              ].map((r) => (
                <div key={r.key} className="space-y-1">
                  <Label className="text-xs text-gray-600">{r.label}</Label>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((v) => (
                      <button key={v} onClick={() => setNewFeedback({ ...newFeedback, [r.key]: v })}>
                        <Star className={`w-5 h-5 ${v <= newFeedback[r.key] ? "text-amber-400 fill-amber-400" : "text-gray-200"}`} />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-gray-600">Strengths</Label>
              <Textarea value={newFeedback.strengths} onChange={(e) => setNewFeedback({ ...newFeedback, strengths: e.target.value })} placeholder="Key strengths observed..." className="bg-gray-50 border-gray-200 text-sm min-h-[60px]" />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-gray-600">Areas for Improvement</Label>
              <Textarea value={newFeedback.improvements} onChange={(e) => setNewFeedback({ ...newFeedback, improvements: e.target.value })} placeholder="Areas to improve..." className="bg-gray-50 border-gray-200 text-sm min-h-[60px]" />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-gray-600">Notes</Label>
              <Textarea value={newFeedback.notes} onChange={(e) => setNewFeedback({ ...newFeedback, notes: e.target.value })} placeholder="Additional notes..." className="bg-gray-50 border-gray-200 text-sm min-h-[60px]" />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-gray-600">Recommendation</Label>
              <div className="flex gap-2">
                {["Strong Hire", "Hire", "Maybe", "No Hire"].map((r) => (
                  <Button key={r} size="sm" variant="outline" onClick={() => setNewFeedback({ ...newFeedback, recommendation: r })}
                    className={newFeedback.recommendation === r ? `${recColors[r]} font-semibold` : "border-gray-200 text-gray-400 !bg-transparent"}>
                    {r}
                  </Button>
                ))}
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button variant="outline" onClick={() => setShowAdd(false)} className="flex-1 border-gray-200 text-gray-500 !bg-transparent">Cancel</Button>
              <Button onClick={handleAddFeedback} className="flex-1 bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] text-white">
                <Send className="w-4 h-4 mr-1" /> Submit Feedback
              </Button>
            </div>
          </div>
        </div>
      )}
    </CompanyDashboardLayout>
  );
}