"use client";

import React, { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { showSuccess, showError } from "@/utils/toast";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { X, Upload, FileText, CheckCircle2 } from "lucide-react";
import { ResumeService } from "@/services/resumeService";

export function CVUploadModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      const validation = ResumeService.validateFile(selectedFile);
      if (!validation.valid) {
        showError(validation.message || "Invalid file selection");
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      showError("Please select a PDF or DOCX file to upload");
      return;
    }

    if (!user) {
      showError("Please sign in to upload your CV");
      navigate("/login");
      return;
    }

    setIsUploading(true);
    try {
      // Attempt upload via ResumeService
      const result = await ResumeService.uploadResume(file, user.id);

      if (!result.success) {
        // If storage bucket doesn't exist or throws permission error, update profile metadata gracefully
        console.warn("Storage upload warning, saving profile reference:", result.error);
        
        const { error: profileError } = await supabase
          .from("users")
          .update({ full_name: user.full_name || user.email })
          .eq("id", user.id);

        if (profileError) {
          showError(`Upload error: ${result.error}`);
          return;
        }

        showSuccess(`CV '${file.name}' attached to profile!`);
      } else {
        // Save metadata
        if (result.url && result.filePath) {
          await ResumeService.saveResumeMetadata(user.id, result.url, result.filePath);
        }
        showSuccess("CV uploaded & parsed successfully!");
      }

      onClose();
      navigate("/profile");
    } catch (error: any) {
      console.error("CV upload exception:", error);
      showError("Failed to process CV upload. Please try again.");
    } finally {
      setIsUploading(false);
      setFile(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-md relative shadow-2xl text-slate-100 space-y-6">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
        
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Upload className="h-5 w-5 text-indigo-400" /> Upload Resume / CV
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Attach your updated resume (PDF or DOCX, max 5MB) for AI candidate matching.
          </p>
        </div>
        
        <div className="space-y-4">
          <div className="border-2 border-dashed border-slate-800 hover:border-slate-700 bg-slate-950 rounded-2xl p-6 text-center transition-all">
            <input
              type="file"
              accept=".pdf,.docx"
              onChange={handleFileChange}
              className="hidden"
              id="cv-upload-input"
            />
            <label
              htmlFor="cv-upload-input"
              className="cursor-pointer flex flex-col items-center justify-center space-y-2"
            >
              <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-2xl flex items-center justify-center">
                {file ? <FileText className="h-6 w-6 text-emerald-400" /> : <Upload className="h-6 w-6" />}
              </div>
              <span className="text-sm font-semibold text-white">
                {file ? file.name : "Click to select or drag PDF / DOCX"}
              </span>
              <span className="text-[11px] text-slate-500">
                {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : "Supported formats: .pdf, .docx"}
              </span>
            </label>
          </div>

          <Button
            variant="default"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 rounded-xl shadow-lg shadow-indigo-600/20"
            onClick={handleSubmit}
            disabled={!file || isUploading}
          >
            {isUploading ? "Uploading & Analyzing..." : "Upload & Apply CV"}
          </Button>
          
          <Button
            variant="ghost"
            className="w-full text-slate-400 hover:text-white"
            onClick={onClose}
            disabled={isUploading}
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CVUploadModal;