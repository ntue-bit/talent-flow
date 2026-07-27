"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar as CalendarIcon, Clock, Video, User, Plus, CheckCircle2, XCircle, Mail, MapPin } from "lucide-react";
import { showSuccess } from "@/utils/toast";

export interface ScheduledInterview {
  id: string;
  candidate_name: string;
  candidate_email: string;
  job_title: string;
  date: string;
  time: string;
  type: "Technical" | "Behavioral" | "Culture Fit" | "Final Round";
  meeting_link?: string;
  status: "Scheduled" | "Completed" | "Cancelled";
  notes?: string;
}

const mockInterviews: ScheduledInterview[] = [
  {
    id: "int-1",
    candidate_name: "Alex Morgan",
    candidate_email: "alex.morgan@tech.io",
    job_title: "Senior Full Stack Engineer",
    date: new Date().toISOString(),
    time: "2:00 PM EST",
    type: "Technical",
    meeting_link: "https://meet.google.com/abc-defg-hij",
    status: "Scheduled",
    notes: "Deep dive into system architecture & React performance.",
  },
  {
    id: "int-2",
    candidate_name: "David Miller",
    candidate_email: "dmiller@cloud.com",
    job_title: "Lead DevOps Specialist",
    date: new Date(Date.now() + 86400000).toISOString(),
    time: "10:30 AM EST",
    type: "Final Round",
    meeting_link: "https://zoom.us/j/987654321",
    status: "Scheduled",
    notes: "Executive interview with VP of Engineering.",
  },
];

export function InterviewScheduler() {
  const [interviews, setInterviews] = useState<ScheduledInterview[]>(mockInterviews);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isOpen, setIsOpen] = useState(false);

  // New Interview Form state
  const [candidateName, setCandidateName] = useState("");
  const [candidateEmail, setCandidateEmail] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [interviewTime, setInterviewTime] = useState("");
  const [interviewType, setInterviewType] = useState<ScheduledInterview["type"]>("Technical");
  const [meetingLink, setMeetingLink] = useState("");
  const [notes, setNotes] = useState("");

  const handleCreateInterview = () => {
    if (!candidateName || !jobTitle || !interviewTime) {
      return;
    }

    const newInt: ScheduledInterview = {
      id: `int-${Date.now()}`,
      candidate_name: candidateName,
      candidate_email: candidateEmail || "candidate@example.com",
      job_title: jobTitle,
      date: (selectedDate || new Date()).toISOString(),
      time: interviewTime,
      type: interviewType,
      meeting_link: meetingLink || "https://meet.google.com/gen-link",
      status: "Scheduled",
      notes,
    };

    setInterviews([newInt, ...interviews]);
    showSuccess(`Interview scheduled for ${candidateName}`);
    setIsOpen(false);
    
    // Reset Form
    setCandidateName("");
    setCandidateEmail("");
    setJobTitle("");
    setInterviewTime("");
    setMeetingLink("");
    setNotes("");
  };

  const handleStatusChange = (id: string, newStatus: ScheduledInterview["status"]) => {
    setInterviews(prev => prev.map(i => i.id === id ? { ...i, status: newStatus } : i));
    showSuccess(`Interview status updated to ${newStatus}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <CalendarIcon className="h-6 w-6 text-indigo-400" />
            Interview Schedule Manager
          </h2>
          <p className="text-slate-400 text-sm">
            Organize upcoming candidate rounds, generate calendar invites, and add video conference links.
          </p>
        </div>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold gap-2 shadow-lg shadow-indigo-600/20">
              <Plus className="h-4 w-4" /> Schedule Interview
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-slate-800 text-slate-100 max-w-md">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
                <Video className="h-5 w-5 text-indigo-400" />
                Schedule New Interview Round
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 pt-2">
              <div>
                <label className="text-xs font-semibold text-slate-400">Candidate Full Name</label>
                <Input
                  placeholder="e.g. Sarah Chen"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  className="bg-slate-950 border-slate-800 text-white mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400">Candidate Email</label>
                <Input
                  placeholder="e.g. sarah.chen@example.com"
                  value={candidateEmail}
                  onChange={(e) => setCandidateEmail(e.target.value)}
                  className="bg-slate-950 border-slate-800 text-white mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400">Position Title</label>
                <Input
                  placeholder="e.g. Senior Frontend Engineer"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="bg-slate-950 border-slate-800 text-white mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-400">Round Type</label>
                  <Select
                    value={interviewType}
                    onValueChange={(val: any) => setInterviewType(val)}
                  >
                    <SelectTrigger className="bg-slate-950 border-slate-800 text-white mt-1">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800 text-white">
                      <SelectItem value="Technical">Technical</SelectItem>
                      <SelectItem value="Behavioral">Behavioral</SelectItem>
                      <SelectItem value="Culture Fit">Culture Fit</SelectItem>
                      <SelectItem value="Final Round">Final Round</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-400">Time & Timezone</label>
                  <Input
                    placeholder="2:30 PM EST"
                    value={interviewTime}
                    onChange={(e) => setInterviewTime(e.target.value)}
                    className="bg-slate-950 border-slate-800 text-white mt-1"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400">Meeting Video URL</label>
                <Input
                  placeholder="https://meet.google.com/..."
                  value={meetingLink}
                  onChange={(e) => setMeetingLink(e.target.value)}
                  className="bg-slate-950 border-slate-800 text-white mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400">Interviewer Notes</label>
                <Textarea
                  placeholder="Focus areas, system design topics..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="bg-slate-950 border-slate-800 text-white mt-1"
                  rows={2}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
                <Button
                  onClick={handleCreateInterview}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold"
                >
                  Send Invite & Save
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Date Picker Side Panel */}
        <Card className="bg-slate-900/60 border-slate-800 lg:col-span-1 p-4">
          <CardHeader className="p-2 mb-2">
            <CardTitle className="text-sm font-bold text-white flex items-center gap-2">
              <CalendarIcon className="h-4 w-4 text-indigo-400" /> Select Date
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 flex justify-center">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="bg-slate-950 rounded-xl border border-slate-800 text-white"
            />
          </CardContent>
        </Card>

        {/* Interviews Feed */}
        <div className="lg:col-span-2 space-y-4">
          {interviews.length === 0 ? (
            <Card className="bg-slate-900/60 border-slate-800 p-8 text-center text-slate-400">
              <Clock className="h-10 w-10 text-slate-600 mx-auto mb-2" />
              <p>No interviews scheduled for this period.</p>
            </Card>
          ) : (
            interviews.map((item) => (
              <Card
                key={item.id}
                className="bg-slate-900/60 border-slate-800 p-5 space-y-4 hover:border-slate-700 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base">{item.candidate_name}</h4>
                      <p className="text-xs text-slate-400 flex items-center gap-1">
                        <Mail className="h-3 w-3" /> {item.candidate_email} • {item.job_title}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20">
                      {item.type}
                    </Badge>
                    <Badge
                      className={
                        item.status === "Completed"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                          : item.status === "Cancelled"
                          ? "bg-red-500/10 text-red-400 border-red-500/20"
                          : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                      }
                    >
                      {item.status}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                  <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                    <Clock className="h-4 w-4 text-indigo-400" />
                    <span>{new Date(item.date).toLocaleDateString()} at {item.time}</span>
                  </div>

                  {item.meeting_link && (
                    <a
                      href={item.meeting_link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-indigo-400 hover:underline truncate"
                    >
                      <Video className="h-4 w-4 text-indigo-400 shrink-0" />
                      <span className="truncate">{item.meeting_link}</span>
                    </a>
                  )}
                </div>

                {item.notes && (
                  <p className="text-xs text-slate-400 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80">
                    <span className="font-semibold text-slate-300">Notes: </span>
                    {item.notes}
                  </p>
                )}

                <div className="flex justify-end gap-2 pt-1">
                  {item.status === "Scheduled" && (
                    <>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleStatusChange(item.id, "Cancelled")}
                        className="text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10"
                      >
                        <XCircle className="h-3.5 w-3.5 mr-1" /> Cancel
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleStatusChange(item.id, "Completed")}
                        className="text-xs text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Mark Completed
                      </Button>
                    </>
                  )}
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default InterviewScheduler;