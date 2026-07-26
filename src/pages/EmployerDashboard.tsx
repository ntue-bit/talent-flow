"import { useState, useEffect } from \"react\";
import { useAuth } from \"@/hooks/use-auth\";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableHead, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { toast } from "@/hooks/use-toast";
import { useRouter } from \"next/navigation\";
import { Job } from "@/types";
import { Application } from "@/types";
import { EmployerHeaderWrapper } from \"@/components/employer/EmployerHeaderWrapper\"; // Add this import

export default function EmployerDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [loadingApplications, setLoadingApplications] = useState(true);
  const [showInterviewDialog, setShowInterviewDialog] = useState(false);
  const [interviewDate, setInterviewDate] = useState<Date | null>(undefined);
  const [interviewTime, setInterviewTime] = useState(\"\");
  const [interviewNotes, setInterviewNotes] = useState(\"\");

  // Check if user is employer or admin
  useEffect(() => {
    if (!loading && user) {
      if (user.role !== \"employer\" && user.role !== \"admin\") {
        router.push(\"/unauthorized\");
      }
    }
  }, [user, loading, router]);

  // Fetch jobs for employer
  useEffect(() => {
    const fetchJobs = async () => {
      if (!user) return;
      
      setLoadingJobs(true);
      const { data, error } = await supabase
        .from(\"jobs\")
        .select(\"*\")
        .eq(\"employer_id\", user.id)
        .order(\"created_at\", { ascending: false });

      if (error) {
        toast({
          title: \"Error fetching jobs\",
          description: error.message,
          variant: \"destructive\"
        });
      } else {
        setJobs(data || []);
      }
      setLoadingJobs(false);
    };

    fetchJobs();
  }, [user]);

  // Fetch applications for employer's jobs
  useEffect(() => {
    const fetchApplications = async () => {
      if (!user || jobs.length === 0) return;

      setLoadingApplications(true);
      const jobIds = jobs.map(job => job.id);
      
      const { data, error } = await supabase
        .from(\"applications\")
        .select(\"*, candidate:profiles(*)\")
        .in(\"job_id\", jobIds)
        .order(\"applied_at\", { ascending: false });

      if (error) {
        toast({
          title: \"Error fetching applications\",
          description: error.message,
          variant: \"destructive\"
        });
      } else {
        setApplications(data || []);
      }
      setLoadingApplications(false);
    };

    fetchApplications();
  }, [user, jobs]);

  // ... rest of the component remains the same ...

  return (
    <div className=\"container mx-auto p-6 space-y-6\">
      {/* Add EmployerHeaderWrapper at the top */}
      <EmployerHeaderWrapper />
      
      <div>
        <h1 className=\"text-3xl font-bold\">Employer Dashboard</h1>
        <p className=\"text-muted-foreground\">Manage your job postings and applications</p>
      </div>

      {/* Stats Overview */}
      <div className=\"grid gap-4 md:grid-cols-4\">
        {/* ... existing cards ... */}
      </div>

      {/* Jobs List */}
      <Card>
        <CardHeader>
          <CardTitle>Your Jobs ({jobs.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {/* ... jobs list ... */}
        </CardContent>
      </Card>

      {/* Applications Table */}
      <Card>
        <CardHeader>
          <CardTitle>Applications ({applications.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {/* ... applications table ... */}
        </CardContent>
      </Card>

      {/* Interview Scheduling Dialog */}
      <Dialog open={showInterviewDialog} onOpenChange={setShowInterviewDialog}>
        <DialogContent>
          {/* ... dialog content ... */}
        </DialogContent>
      </Dialog>
    </div>
  );
}