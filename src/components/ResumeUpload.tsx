<<<<<<< SEARCH import { useState, useCallback, useRef } from 'react'; import { useAuth } from '@/hooks/useAuth'; import { ResumeService } from '@/services/resumeService'; import { Button } from '@/components/ui/button'; import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'; import { Progress } from '@/components/ui/progress'; import { useToast } from '@/components/ui/use-toast'; import { FileUp, FileText, CheckCircle, XCircle, Eye, Download } from 'lucide-react'; interface ResumeUploadProps { onUploadComplete?: (url: string) => void; } export function ResumeUpload({ onUploadComplete }: ResumeUploadProps) { const { user } = useAuth(); const { toast } = useToast(); const [uploadProgress, setUploadProgress] = useState(0); const [isUploading, setIsUploading] = useState(false); const [uploadedUrl, setUploadedUrl] = useState<string | null>(null); const [previewUrl, setPreviewUrl] = useState<string | null>(null); const [fileInfo, setFileInfo] = useState<{ name: string; size: number; type: string; } | null>(null); const previewUrlRef = useRef<string | null>(null); const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => { const file = e.target.files?.[0]; if (!file) return; // Validate file type const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']; if (!allowedTypes.includes(file.type)) { toast({ title: 'Invalid file type', description: 'Please upload a PDF or Word document (.doc, .docx)', variant: 'destructive', }); return; } // Validate file size (max 5MB) if (file.size > 5 * 1024 * 1024) { toast({ title: 'File too large', description: 'Please upload a file smaller than 5MB', variant: 'destructive', }); return; } if (!user) { toast({ title: 'Not authenticated', description: 'Please log in to upload your resume', variant: 'destructive', }); return; } // Set file info for preview setFileInfo({ name: file.name, size: file.size, type: file.type, }); // Generate preview URL const previewUrl = URL.createObjectURL(file); setPreviewUrl(previewUrl); previewUrlRef.current = previewUrl; setIsUploading(true); setUploadProgress(0); try { // Simulate upload progress const progressInterval = setInterval(() => { setUploadProgress(prev => Math.min(prev + 10, 90)); }, 200); // Upload to Supabase Storage const result = await ResumeService.uploadResume(file, user.id); clearInterval(progressInterval); setUploadProgress(100); if (result.success && result.url) { // Save metadata to database const saved = await ResumeService.saveResumeMetadata(user.id, result.url, result.filePath || ''); if (saved) { setUploadedUrl(result.url); onUploadComplete?.(result.url); toast({ title: 'Resume uploaded successfully', description: 'Your resume has been saved to your profile', }); } else { toast({ title: 'Upload completed with warnings', description: 'File uploaded but could not be saved to profile', variant: 'destructive', }); } } else { throw new Error(result.error || 'Upload failed'); } } catch (error) { console.error('[ResumeUpload] Upload error:', error); toast({ title: 'Upload failed', description: error instanceof Error ? error.message : 'Please try again', variant: 'destructive', }); } finally { setIsUploading(false); setUploadProgress(0); } }, [user, toast, onUploadComplete]); // Clean up preview URL on unmount useEffect(() => { return () => { if (previewUrlRef.current) { URL.revokeObjectURL(previewUrlRef.current); } }; }, []); return ( <Card className="w-full max-w-md"> <CardHeader> <CardTitle className="flex items-center gap-2"> <FileText className="h-5 w-5" /> Upload Resume <span className="ml-2 text-sm font-medium"> {fileInfo?.name || 'Click to upload resume'} </span> </CardTitle> <CardDescription> Upload your CV/resume in PDF or Word format (max 5MB) </CardDescription> </CardHeader> <CardContent> <div className="space-y-4"> {uploadedUrl && ( <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg"> <CheckCircle className="h-5 w-5 text-green-600" /> <span className="text-sm text-green-800">Resume uploaded successfully</span> </div> )} {fileInfo && ( <div className="p-4 bg-gray-50 rounded-lg"> <div className="flex items-center gap-3 mb-3"> <Eye className="h-6 w-6 text-blue-500" /> <div> <p className="font-medium">{fileInfo.name}</p> <p className="text-sm text-muted-foreground"> {ResumeService.getFileTypeDisplay(fileInfo.type)} • {ResumeService.formatFileSize(fileInfo.size)} </p> </div> </div> {previewUrl && ( <div className="space-y-3"> <div className="flex justify-center"> <iframe src={previewUrl} title="Resume preview" className="w-full h-64 border rounded-lg" style={{ minHeight: '200px' }} /> </div> <div className="flex justify-center space-x-3"> <Button variant="outline" size="icon" onClick={() => { window.open(previewUrl, '_blank'); }} > <Eye className="h-4 w-4" /> </Button> <Button variant="outline" size="icon" onClick={() => { const link = document.createElement('a'); link.href = previewUrl; link.download = fileInfo.name; link.click(); }} > <Download className="h-4 w-4" /> </Button> </div> </div> )} </div> )} <label htmlFor="resume-upload" className="flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary transition-colors" > <FileUp className="h-8 w-8 mb-2 text-muted-foreground" /> <span className="text-sm font-medium"> {isUploading ? 'Uploading...' : fileInfo ? 'Change file' : 'Click to upload resume'} </span> <span className="text-xs text-muted-foreground mt-1"> PDF, DOC, or DOCX (max 5MB) </span> <input id="resume-upload" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="hidden" onChange={handleFileChange} disabled={isUploading} /> </label> {isUploading && ( <div className="space-y-2"> <Progress value={uploadProgress} className="w-full" /> <p className="text-xs text-muted-foreground"> Uploading... {uploadProgress}% </p> </div> )} <Button variant="outline" className="w-full" onClick={() => { const input = document.getElementById('resume-upload') as HTMLInputElement; if (input) input.click(); }} disabled={isUploading} > Choose File </Button> </div> </CardContent> </Card> ); } ======= import { useState, useCallback, useRef } from 'react'; import { useAuth } from '@/hooks/useAuth'; import { ResumeService } from '@/services/resumeService'; import { Button } from '@/components/ui/button'; import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'; import { Progress } from '@/components/ui/progress'; import { useToast } from '@/components/ui/use-toast'; import { FileUp, FileText, CheckCircle, XCircle, Eye, Download } from 'lucide-react'; interface ResumeUploadProps { onUploadComplete?: (url: string) => void; } export function ResumeUpload({ onUploadComplete }: ResumeUploadProps) { const { user } = useAuth(); const { toast } = useToast(); const [uploadProgress, setUploadProgress] = useState(0); const [isUploading, setIsUploading] = useState(false); const [uploadedUrl, setUploadedUrl] = useState<string | null>(null); const [previewUrl, setPreviewUrl] = useState<string | null>(null); const [fileInfo, setFileInfo] = useState<{ name: string; size: number; type: string; } | null>(null); const previewUrlRef = useRef<string | null>(null); const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => { const file = e.target.files?.[0]; if (!file) return; // Validate file type const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']; if (!allowedTypes.includes(file.type)) { toast({ title: 'Invalid file type', description: 'Please upload a PDF or Word document<dyad-write path="src/components/ResumeUpload.tsx" description="Fixing file validation and error handling"> <<<<<<< SEARCH import { useState, useCallback, useRef } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { ResumeService } from '@/services/resumeService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/components/ui/use-toast';
import { FileUp, FileText, CheckCircle, Eye, Download } from 'lucide-react';

interface ResumeUploadProps {
  onUploadComplete?: (url: string) => void;
}

export function ResumeUpload({ onUploadComplete }: ResumeUploadProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileInfo, setFileInfo] = useState<{ name: string; size: number; type: string; } | null>(null);
  const previewUrlRef = useRef<string | null>(null);

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file using ResumeService
    const validation = ResumeService.validateFile(file);
    if (!validation.valid) {
      toast({
        title: validation.message,
        variant: 'destructive',
      });
      return;
    }

    // Set file info for preview
    setFileInfo({
      name: file.name,
      size: file.size,
      type: file.type,
    });

    // Generate preview URL
    const previewUrl = URL.createObjectURL(file);
    setPreviewUrl(previewUrl);
    previewUrlRef.current = previewUrl;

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
        const saved = await ResumeService.saveResumeMetadata(user.id, result.url, result.filePath || '');
        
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

          {fileInfo && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <Eye className="h-6 w-6 text-blue-500" />
                <div>
                  <p className="font-medium">{fileInfo.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {ResumeService.getFileTypeDisplay(fileInfo.type)} •
                    {ResumeService.formatFileSize(fileInfo.size)}
                  </p>
                </div>
              </div>
              
              {previewUrl && (
                <div className="space-y-3">
                  <div className="flex justify-center">
                    <iframe
                      src={previewUrl}
                      title="Resume preview"
                      className="w-full h-64 border rounded-lg"
                      style={{ minHeight: '200px' }}
                    />
                  </div>
                  <div className="flex justify-center space-x-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => {
                        window.open(previewUrl, '_blank');
                      }}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = previewUrl;
                        link.download = fileInfo.name;
                        link.click();
                      }}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          <label
            htmlFor="resume-upload"
            className="flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary transition-colors"
          >
            <FileUp className="h-8 w-8 mb-2 text-muted-foreground" />
            <span className="text-sm font-medium">
              {isUploading ? 'Uploading...' : fileInfo ? 'Change file' : 'Click to upload resume'}
            </span>
            <span className="text-xs text-muted-foreground mt-1">
              PDF, DOCX (max 5MB)
            </span>
            <input
              id="resume-upload"
              type="file"
              accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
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
<<<<<<< END
=======
import { useState, useCallback, useRef } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { ResumeService } from '@/services/resumeService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/components/ui/use-toast';
import { FileUp, FileText, CheckCircle, XCircle, Eye, Download } from 'lucide-react';

interface ResumeUploadProps {
  onUploadComplete?: (url: string) => void;
}

export function ResumeUpload({ onUploadComplete }: ResumeUploadProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileInfo, setFileInfo] = useState<{ name: string; size: number; type: string; } | null>(null);
  const previewUrlRef = useRef<string | null>(null);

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

    // Set file info for preview
    setFileInfo({
      name: file.name,
      size: file.size,
      type: file.type,
    });

    // Generate preview URL
    const previewUrl = URL.createObjectURL(file);
    setPreviewUrl(previewUrl);
    previewUrlRef.current = previewUrl;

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
        const saved = await ResumeService.saveResumeMetadata(user.id, result.url, result.filePath || '');
        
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
          <FileUp className="h-8 w-8 mb-2 text-muted-foreground" />
          <span className="text-sm font-medium">
            {isUploading ? 'Uploading...' : fileInfo ? 'Change file' : 'Click to upload resume'}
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
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {uploadedUrl && (
            <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-sm text-green-800">Resume uploaded successfully</span>
            </div>
          )}

          {fileInfo && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <Eye className="h-6 w-6 text-blue-500" />
                <div>
                  <p className="font-medium">{fileInfo.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {ResumeService.getFileTypeDisplay(fileInfo.type)} •
                    {ResumeService.formatFileSize(fileInfo.size)}
                  </p>
                </div>
              </div>
              
              {previewUrl && (
                <div className="space-y-3">
                  <div className="flex justify-center">
                    <iframe
                      src={previewUrl}
                      title="Resume preview"
                      className="w-full h-64 border rounded-lg"
                      style={{ minHeight: '200px' }}
                    />
                  </div>
                  <div className="flex justify-center space-x-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => {
                        window.open(previewUrl, '_blank');
                      }}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = previewUrl;
                        link.download = fileInfo.name;
                        link.click();
                      }}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          <label
            htmlFor="resume-upload"
            className="flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary transition-colors"
          >
            <FileUp className="h-8 w-8 mb-2 text-muted-foreground" />
            <span className="text-sm font-medium">
              {isUploading ? 'Uploading...' : fileInfo ? 'Change file' : 'Click to upload resume'}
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
>>>>>>> REPLACE
</dyad-search-replace>