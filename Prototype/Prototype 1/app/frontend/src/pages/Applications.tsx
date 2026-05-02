import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Eye,
  MessageSquare,
  GripVertical,
  ArrowRight,
  MapPin,
  DollarSign,
  FileText,
  ExternalLink,
  Mail,
  Phone,
  Users,
  Building2,
} from "lucide-react";
import { useState } from "react";

interface Application {
  id: number;
  company: string;
  role: string;
  appliedDate: string;
  status: string;
  reminder: string;
  logo: string;
  location: string;
  stipend: string;
  recruiterName: string;
  recruiterEmail: string;
  nextStep: string;
  timeline: Array<{ date: string; event: string; status: "done" | "current" | "pending" }>;
  notes: string;
  resumeVersion: string;
}

type ColumnKey = "applied" | "review" | "interview" | "offer" | "rejected";

const initialColumns: Record<ColumnKey, { title: string; color: string; icon: React.ElementType; items: Application[] }> = {
  applied: {
    title: "Applied",
    color: "#3B82F6",
    icon: Clock,
    items: [
      { id: 1, company: "Google", role: "SDE Intern", appliedDate: "Feb 15, 2026", status: "applied", reminder: "Follow up in 5 days", logo: "G", location: "Bangalore", stipend: "₹80,000/mo", recruiterName: "Priya Sharma", recruiterEmail: "priya.s@google.com", nextStep: "Wait for initial screening response", timeline: [{ date: "Feb 15", event: "Application submitted", status: "done" }, { date: "Feb 20", event: "Application received by HR", status: "done" }, { date: "Mar 1", event: "Initial screening", status: "current" }, { date: "Mar 10", event: "Technical interview", status: "pending" }], notes: "Applied through campus portal. Resume v5 submitted.", resumeVersion: "v5" },
      { id: 2, company: "Flipkart", role: "Full Stack Intern", appliedDate: "Feb 20, 2026", status: "applied", reminder: "Awaiting response", logo: "F", location: "Bangalore", stipend: "₹50,000/mo", recruiterName: "Amit Patel", recruiterEmail: "amit.p@flipkart.com", nextStep: "Awaiting HR response", timeline: [{ date: "Feb 20", event: "Application submitted", status: "done" }, { date: "Feb 25", event: "Resume screening", status: "current" }, { date: "Mar 5", event: "Online assessment", status: "pending" }], notes: "Referred by college alumni.", resumeVersion: "v5" },
      { id: 3, company: "Swiggy", role: "ML Intern", appliedDate: "Mar 1, 2026", status: "applied", reminder: "Follow up in 3 days", logo: "S", location: "Remote", stipend: "₹60,000/mo", recruiterName: "Neha Gupta", recruiterEmail: "neha.g@swiggy.com", nextStep: "Follow up on application status", timeline: [{ date: "Mar 1", event: "Application submitted", status: "done" }, { date: "Mar 5", event: "Resume review", status: "current" }], notes: "Applied for ML team specifically.", resumeVersion: "v4" },
    ],
  },
  review: {
    title: "Under Review",
    color: "#FFB800",
    icon: Eye,
    items: [
      { id: 4, company: "Microsoft", role: "SDE Intern", appliedDate: "Feb 10, 2026", status: "review", reminder: "Profile being reviewed", logo: "M", location: "Hyderabad", stipend: "₹75,000/mo", recruiterName: "Rahul Verma", recruiterEmail: "rahul.v@microsoft.com", nextStep: "Technical assessment expected this week", timeline: [{ date: "Feb 10", event: "Application submitted", status: "done" }, { date: "Feb 15", event: "Resume shortlisted", status: "done" }, { date: "Feb 25", event: "Profile under review", status: "current" }, { date: "Mar 5", event: "Online assessment", status: "pending" }], notes: "Strong match for Azure team.", resumeVersion: "v5" },
      { id: 5, company: "Razorpay", role: "Platform Intern", appliedDate: "Feb 18, 2026", status: "review", reminder: "Technical assessment pending", logo: "R", location: "Bangalore", stipend: "₹55,000/mo", recruiterName: "Kavita Singh", recruiterEmail: "kavita.s@razorpay.com", nextStep: "Complete online coding test", timeline: [{ date: "Feb 18", event: "Application submitted", status: "done" }, { date: "Feb 22", event: "Resume reviewed", status: "done" }, { date: "Mar 1", event: "Technical assessment", status: "current" }], notes: "Coding test link received via email.", resumeVersion: "v5" },
    ],
  },
  interview: {
    title: "Interview",
    color: "#8B5CF6",
    icon: MessageSquare,
    items: [
      { id: 6, company: "Amazon", role: "Backend Intern", appliedDate: "Feb 5, 2026", status: "interview", reminder: "Interview in 2 days — revise OS concepts", logo: "A", location: "Remote", stipend: "₹60,000/mo", recruiterName: "Deepak Kumar", recruiterEmail: "deepak.k@amazon.com", nextStep: "Technical interview on Mar 8 at 2:00 PM IST", timeline: [{ date: "Feb 5", event: "Application submitted", status: "done" }, { date: "Feb 12", event: "Resume shortlisted", status: "done" }, { date: "Feb 20", event: "Online assessment passed", status: "done" }, { date: "Mar 8", event: "Technical interview", status: "current" }, { date: "Mar 15", event: "HR interview", status: "pending" }], notes: "Focus on OS, DBMS, and system design. Interviewer: Senior SDE.", resumeVersion: "v5" },
    ],
  },
  offer: {
    title: "Offer",
    color: "#06D6A0",
    icon: CheckCircle2,
    items: [
      { id: 7, company: "PhonePe", role: "Mobile Dev Intern", appliedDate: "Jan 25, 2026", status: "offer", reminder: "Respond by Mar 10", logo: "P", location: "Bangalore", stipend: "₹50,000/mo", recruiterName: "Sanjay Mehta", recruiterEmail: "sanjay.m@phonepe.com", nextStep: "Accept or decline offer by Mar 10", timeline: [{ date: "Jan 25", event: "Application submitted", status: "done" }, { date: "Feb 1", event: "Resume shortlisted", status: "done" }, { date: "Feb 10", event: "Technical interview cleared", status: "done" }, { date: "Feb 18", event: "HR interview cleared", status: "done" }, { date: "Feb 25", event: "Offer received!", status: "done" }], notes: "Offer: ₹50K/mo + performance bonus. 6-month internship with PPO possibility.", resumeVersion: "v4" },
    ],
  },
  rejected: {
    title: "Rejected",
    color: "#EF4444",
    icon: XCircle,
    items: [
      { id: 8, company: "Zomato", role: "Data Intern", appliedDate: "Jan 30, 2026", status: "rejected", reminder: "Consider reapplying next cycle", logo: "Z", location: "Delhi", stipend: "₹45,000/mo", recruiterName: "Anita Rao", recruiterEmail: "anita.r@zomato.com", nextStep: "Reapply in next hiring cycle (Jun 2026)", timeline: [{ date: "Jan 30", event: "Application submitted", status: "done" }, { date: "Feb 5", event: "Resume reviewed", status: "done" }, { date: "Feb 15", event: "Online assessment", status: "done" }, { date: "Feb 22", event: "Application rejected", status: "done" }], notes: "Feedback: Need stronger SQL and Spark skills. Reapply after improving.", resumeVersion: "v3" },
    ],
  },
};

const logoColors: Record<string, string> = {
  G: "#4285F4", M: "#00A4EF", A: "#FF9900", F: "#FFB800",
  R: "#3B82F6", Z: "#EF4444", P: "#6D28D9", S: "#FF6B00",
};

export default function ApplicationsPage() {
  const [columns, setColumns] = useState(initialColumns);
  const [dragItem, setDragItem] = useState<{ app: Application; fromCol: ColumnKey } | null>(null);
  const [selectedApp, setSelectedApp] = useState<{ app: Application; colColor: string } | null>(null);

  const handleDragStart = (app: Application, fromCol: ColumnKey) => {
    setDragItem({ app, fromCol });
  };

  const handleDrop = (toCol: ColumnKey) => {
    if (!dragItem || dragItem.fromCol === toCol) {
      setDragItem(null);
      return;
    }
    setColumns((prev) => {
      const updated = { ...prev };
      updated[dragItem.fromCol] = {
        ...updated[dragItem.fromCol],
        items: updated[dragItem.fromCol].items.filter((a) => a.id !== dragItem.app.id),
      };
      updated[toCol] = {
        ...updated[toCol],
        items: [...updated[toCol].items, { ...dragItem.app, status: toCol }],
      };
      return updated;
    });
    setDragItem(null);
  };

  return (
    <DashboardLayout title="Application Tracker" subtitle="Manage your placement applications with Kanban board">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {(Object.entries(columns) as [ColumnKey, typeof columns[ColumnKey]][]).map(([key, col]) => (
          <Card key={key} className="bg-white border-gray-100 shadow-sm">
            <CardContent className="p-4 text-center">
              <col.icon className="w-5 h-5 mx-auto mb-2" style={{ color: col.color }} />
              <div className="text-2xl font-bold" style={{ color: col.color }}>{col.items.length}</div>
              <p className="text-xs text-gray-500 mt-1">{col.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex items-center gap-2 mb-4 text-xs text-gray-400">
        <ArrowRight className="w-3 h-3" />
        <span>Drag cards between columns to update status • Click a card to view details</span>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 overflow-x-auto">
        {(Object.entries(columns) as [ColumnKey, typeof columns[ColumnKey]][]).map(([key, col]) => (
          <div
            key={key}
            className="min-w-[250px]"
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(key)}
          >
            <div className="flex items-center gap-2 mb-4 px-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: col.color }} />
              <h3 className="text-sm font-semibold text-gray-900">{col.title}</h3>
              <Badge variant="outline" className="ml-auto border-gray-200 text-gray-400 text-xs">
                {col.items.length}
              </Badge>
            </div>
            <div className="space-y-3 min-h-[100px] rounded-xl bg-gray-50/50 p-2">
              {col.items.map((app) => (
                <Card
                  key={app.id}
                  draggable
                  onDragStart={() => handleDragStart(app, key)}
                  onClick={() => setSelectedApp({ app, colColor: col.color })}
                  className="bg-white border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                  style={{ borderLeftWidth: 3, borderLeftColor: col.color }}
                >
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0"
                        style={{ backgroundColor: `${logoColors[app.logo]}12`, color: logoColors[app.logo] }}
                      >
                        {app.logo}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">{app.company}</p>
                        <p className="text-xs text-gray-500 truncate">{app.role}</p>
                      </div>
                      <GripVertical className="w-4 h-4 text-gray-200 group-hover:text-gray-400 ml-auto shrink-0 transition-colors" />
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                      <Calendar className="w-3 h-3" /> {app.appliedDate}
                    </div>
                    <div className="flex items-start gap-2 p-2 rounded-lg bg-gray-50">
                      <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: col.color }} />
                      <p className="text-xs text-gray-500">{app.reminder}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Application Detail Dialog */}
      <Dialog open={!!selectedApp} onOpenChange={() => setSelectedApp(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto bg-white">
          {selectedApp && (
            <>
              <DialogHeader>
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-xl shrink-0"
                    style={{ backgroundColor: `${logoColors[selectedApp.app.logo]}12`, color: logoColors[selectedApp.app.logo] }}
                  >
                    {selectedApp.app.logo}
                  </div>
                  <div>
                    <DialogTitle className="text-xl font-bold text-gray-900">{selectedApp.app.role}</DialogTitle>
                    <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                      <Building2 className="w-4 h-4" /> {selectedApp.app.company}
                    </p>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-5 mt-4">
                {/* Quick Info */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <MapPin className="w-4 h-4 text-[#8B5CF6] mb-1" />
                    <p className="text-xs text-gray-400">Location</p>
                    <p className="text-sm font-medium text-gray-900">{selectedApp.app.location}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <DollarSign className="w-4 h-4 text-emerald-500 mb-1" />
                    <p className="text-xs text-gray-400">Stipend</p>
                    <p className="text-sm font-medium text-gray-900">{selectedApp.app.stipend}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <Calendar className="w-4 h-4 text-blue-500 mb-1" />
                    <p className="text-xs text-gray-400">Applied</p>
                    <p className="text-sm font-medium text-gray-900">{selectedApp.app.appliedDate}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <FileText className="w-4 h-4 text-amber-500 mb-1" />
                    <p className="text-xs text-gray-400">Resume</p>
                    <p className="text-sm font-medium text-gray-900">{selectedApp.app.resumeVersion}</p>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="flex items-center gap-3">
                  <Badge className="text-white text-sm px-3 py-1" style={{ backgroundColor: selectedApp.colColor }}>
                    {selectedApp.app.status.charAt(0).toUpperCase() + selectedApp.app.status.slice(1)}
                  </Badge>
                  <span className="text-sm text-gray-500">{selectedApp.app.reminder}</span>
                </div>

                <Separator />

                {/* Next Step */}
                <div className="p-4 rounded-xl bg-[#8B5CF6]/5 border border-[#8B5CF6]/10">
                  <h4 className="text-sm font-semibold text-[#8B5CF6] mb-1">Next Step</h4>
                  <p className="text-sm text-gray-700">{selectedApp.app.nextStep}</p>
                </div>

                {/* Timeline */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Application Timeline</h4>
                  <div className="space-y-0">
                    {selectedApp.app.timeline.map((event, i) => (
                      <div key={i} className="flex items-start gap-3 relative">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full shrink-0 z-10 ${
                            event.status === "done" ? "bg-emerald-500" : event.status === "current" ? "bg-[#8B5CF6] ring-4 ring-[#8B5CF6]/20" : "bg-gray-300"
                          }`} />
                          {i < selectedApp.app.timeline.length - 1 && (
                            <div className="w-px h-8 bg-gray-200" />
                          )}
                        </div>
                        <div className="pb-4 -mt-0.5">
                          <p className={`text-sm font-medium ${event.status === "pending" ? "text-gray-400" : "text-gray-900"}`}>{event.event}</p>
                          <p className="text-xs text-gray-400">{event.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Recruiter Info */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Recruiter Contact</h4>
                  <div className="flex flex-wrap gap-3">
                    <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 border border-gray-100">
                      <Users className="w-4 h-4 text-[#8B5CF6]" />
                      <span className="text-sm text-gray-700">{selectedApp.app.recruiterName}</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 border border-gray-100">
                      <Mail className="w-4 h-4 text-blue-500" />
                      <span className="text-sm text-gray-700">{selectedApp.app.recruiterEmail}</span>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Notes</h4>
                  <p className="text-sm text-gray-600 p-3 rounded-lg bg-amber-50 border border-amber-100">{selectedApp.app.notes}</p>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" className="border-gray-200 text-gray-500 hover:bg-gray-50 !bg-transparent">
                    <Mail className="w-4 h-4 mr-1.5" /> Email Recruiter
                  </Button>
                  <Button className="bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:from-[#7C3AED] hover:to-[#5B21B6] text-white">
                    <ExternalLink className="w-4 h-4 mr-1.5" /> View Application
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