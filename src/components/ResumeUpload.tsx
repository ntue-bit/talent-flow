import { useState, useCallback } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { ResumeService } from '@/services/resumeService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/components/ui/use-toast';
import { FileUp, FileText, CheckCircle, XCircle } from 'lucide-react';

interface ResumeUploadProps {
  onUploadComplete?: (url: string) => void;
}

export function ResumeUpload({ onUploadComplete }: ResumeUploadProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 
                          'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      toast({
        title: 'Invalid file type',
        description: 'Please upload a PDF or Word document (.doc, .docx)',
        variant: 'destructive',
      });
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: 'File too large',
        description: 'Please upload a file smaller than 5MB',
        variant: 'destructive',
      });
      return;
    }

    if (!user) {
      toast({
        title: 'Not authenticated',
        description: 'Please log in to upload your resume',
        variant: 'destructive',
      });
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90));
      }, 200);

      // Upload to Supabase Storage
      const result = await ResumeService.uploadResume(file, user.id);
      
      clearInterval(progressInterval);
      setUploadProgress(100);

      if (result.success && result.url) {
        // Save metadata to database
        const saved = await ResumeService.saveResumeMetadata(user.id, result.url);
        
        if (saved) {
          setUploadedUrl(result.url);
          onUploadComplete?.(result.url);
          toast({
            title: 'Resume uploaded successfully',
            description: 'Your resume has been saved to your profile',
          });
        } else {
          toast({
            title: 'Upload completed with warnings',
            description: 'File uploaded but could not be saved to profile',
            variant: 'destructive',
          });
        }
      } else {
        throw new Error(result.error || 'Upload failed');
      }
    } catch (error) {
      console.error('[ResumeUpload] Upload error:', error);
      toast({
        title: 'Upload failed',
        description: error instanceof Error ? error.message : 'Please try again',
        variant: 'destructive',
      });
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  }, [user, toast, onUploadComplete]);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Upload Resume
        </CardTitle>
        <CardDescription>
          Upload your CV/resume in PDF or Word format (max 5MB)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {uploadedUrl && (
            <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-sm text-green-800">Resume uploaded successfully</span>
            </div>
          )}

          <label
            htmlFor="resume-upload"
            className="flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary transition-colors"
          >
            <FileUp className="h-8 w-8 mb-2 text-muted-foreground" />
            <span className="text-sm font-medium">
              {isUploading ? 'Uploading...' : 'Click to upload resume'}
            </span>
            <span className="text-xs text-muted-foreground mt-1">
              PDF, DOC, or DOCX (max 5MB)
            </span>
            <input
              id="resume-upload"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="hidden"
              onChange={handleFileChange}
              disabled={isUploading}
            />
          </label>

          {isUploading && (
            <div className="space-y-2">
              <Progress value={uploadProgress} className="w-full" />
              <p className="text-xs text-muted-foreground">
                Uploading... {uploadProgress}%
              </p>
            </div>
          )}

          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              const input = document.getElementById('resume-upload') as HTMLInputElement;
              if (input) input.click();
            }}
            disabled={isUploading}
          >
            Choose File
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}