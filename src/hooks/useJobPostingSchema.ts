import { useEffect } from 'react';
import { Job } from '@/types';
import { generateJobPostingSchema } from '@/utils/generateJobPostingSchema';

export function useJobPostingSchema(job: Job) {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(generateJobPostingSchema(job));
    document.head.appendChild(script);
    return () => document.head.removeChild(script);
  }, [job]);
}