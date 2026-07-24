import { ErrorBoundary } from '@/components/ErrorBoundary';
import { ResumeUpload } from '@/components/ResumeUpload';

export default function ResumeSection({ onUploadComplete }: { onUploadComplete?: (url: string) => void }) {
  return (
    <ErrorBoundary>
      <ResumeUpload onUploadComplete={onUploadComplete} />
    </ErrorBoundary>
  );
}