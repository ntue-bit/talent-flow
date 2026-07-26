import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { toast } from 'sonner';
import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export interface CVParserProps {
  onExtracted: (skills: string[], experience: number) => void;
}

export function CVParser({ onExtracted }: CVParserProps) {
  const [file, setFile] = useState<File | null>(null);
  const { toast } = useToast();

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
  }, []);

  const parseFile = useCallback(async () => {
    if (!file) return;
    try {
      let text = '';
      if (file.type === 'application/pdf') {
        const reader = new FileReader();
        reader.readAsArrayBuffer(file);
        await new Promise((res) => (reader.onload = res));
        const pdf = await pdfjsLib.getDocument(reader.result as ArrayBuffer).promise;
        const pages = await Promise.all(
          Array.from({ length: pdf.numPages }, (_, i) => pdf.getPage(i + 1))
        );
        const pageTexts = await Promise.all(
          pages.map((p) => p.getTextContent().then((t) => t.items.map((i: any) => i.str).join(' ')))
        );
        text = pageTexts.join(' ');
      } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        const reader = new FileReader();
        reader.readAsArrayBuffer(file);
        await new Promise((res) => (reader.onload = res));
        const result = await mammoth.extractRawText({ arrayBuffer: reader.result as ArrayBuffer });
        text = result.value;
      } else {
        throw new Error('Unsupported file type');
      }

      // Simple skill extraction – look for known keywords
      const skillKeywords = ['JavaScript', 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Supabase', 'Docker', 'AWS', 'Azure'];
      const skills = skillKeywords.filter((kw) => text.includes(kw));

      // Rough experience estimation – count years mentioned
      const expMatch = text.match(/(\d+)\s+years? of experience/i);
      const experience = expMatch ? parseInt(expMatch[1], 10) : 0;

      onExtracted(skills, experience);
      toast({
        title: 'CV parsed successfully',
        description: `Found ${skills.length} skill(s) and ${experience} year(s) of experience.`,
      });
    } catch (err: any) {
      console.error(err);
      toast({
        title: 'Parsing failed',
        description: err.message,
        variant: 'destructive',
      });
    }
  }, [file, onExtracted, toast]);

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-gray-700">
        Upload CV (PDF or DOCX)
      </label>
      <input
        type="file"
        accept=".pdf,.docx"
        onChange={handleFileChange}
        className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none"
      />
      <Button onClick={parseFile} disabled={!file}>
        Parse CV
      </Button>
    </div>
  );
}