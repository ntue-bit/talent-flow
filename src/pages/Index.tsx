import { Link } from "react-router-dom";
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { ResumeUpload } from '@/components/ResumeUpload';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default function ResumeSection({ onUploadComplete }: { onUploadComplete?: (url: string) => void }) {
  return (
    <ErrorBoundary>
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Upload Your Resume</h1>
          <p className="text-lg text-muted-foreground">
            Get started by uploading your resume to build your professional profile
          </p>
        </div>
        
        <ResumeUpload onUploadComplete={onUploadComplete} />
        
        <div className="text-center">
          <Link to="/profile" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80">
            View Your Profile
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </ErrorBoundary>
  );
}