"use client";

import React, { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { showSuccess, showError } from "@/utils/toast";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

export function CVUploadModal() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!file || !user) {
      showError("Please select a file and sign in");
      return;
    }

    setIsUploading(true);
    try {
      const result = await supabase.storage
        .from("resumes")
        .upload(`${user.id}/${file.name}`, file, {
          cacheControl: "3600",
          upsert: true,
          contentType: file.type,
        });

      if (result.error) {
        showError(`Upload failed: ${result.error.message}`);
        return;
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from("resumes")
        .getPublicUrl(`${user.id}/${file.name}`);

      showSuccess("CV uploaded successfully!");
      navigate("/profile");
    } catch (error) {
      console.error("CV upload error:", error);
      showError("Failed to upload CV");
    } finally {
      setIsUploading(false);
      setFile(null);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Upload CV</h2>
        <p className="text-gray-600 mb-4">
          Please upload your resume (PDF or DOCX, max 5MB)
        </p>
        <input
          type="file"
          accept=".pdf,.docx"
          onChange={handleFileChange}
          className="mb-4"
        />
        <Button
          variant="default"
          size="lg"
          className="w-full"
          onClick={handleSubmit}
          disabled={isUploading}
        >
          {isUploading ? "Uploading..." : "Upload CV"}
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="mt-2 w-full"
          onClick={() => navigate("/")}
        >
          Cancel
        </Button>
      </div>
    </div>
  );
}

export default CVUploadModal;