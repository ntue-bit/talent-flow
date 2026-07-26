import { supabase } from "@/integrations/supabase/client";

interface ResumeUploadResult {
  success: boolean;
  url?: string;
  error?: string;
  filePath?: string;
}

interface ParsedResumeData {
  skills: string[];
  experience_years: number;
  text: string;
}

interface FileValidationResult {
  valid: boolean;
  message?: string;
}

interface ResumePreviewData {
  fileName: string;
  fileSize: number;
  fileType: string;
  previewUrl: string;
  pageCount?: number;
}

export class ResumeService {
  private static BUCKET_NAME = "resumes";
  private static ALLOWED_TYPES = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];
  private static MAX_SIZE = 5 * 1024 * 1024; // 5MB

  /**
   * Validate file before upload
   */
  static validateFile(file: File): FileValidationResult {
    if (!this.ALLOWED_TYPES.includes(file.type)) {
      return {
        valid: false,
        message: "Only PDF and DOCX files are allowed. Please select a valid file.",
      };
    }

    if (file.size > this.MAX_SIZE) {
      return {
        valid: false,
        message: `File size exceeds 5MB limit. Current size: ${(file.size / 1024 / 1024).toFixed(2)}MB`,
      };
    }

    if (file.size === 0) {
      return { valid: false, message: "File is empty. Please select a valid file." };
    }

    return { valid: true };
  }

  /**
   * Generate a preview URL for the uploaded file
   */
  static generatePreviewUrl(file: File): string {
    return URL.createObjectURL(file);
  }

  /**
   * Revoke a preview URL to free memory
   */
  static revokePreviewUrl(url: string): void {
    URL.revokeObjectURL(url);
  }

  /**
   * Get file info for preview
   */
  static getFilePreviewInfo(file: File): ResumePreviewData {
    return {
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
      previewUrl: this.generatePreviewUrl(file),
    };
  }

  /**
   * Format file size for display
   */
  static formatFileSize(bytes: number): string {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  }

  /**
   * Get file type display name
   */
  static getFileTypeDisplay(type: string): string {
    switch (type) {
      case "application/pdf":
        return "PDF Document";
      case "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        return "Word Document (DOCX)";
      default:
        return "Unknown";
    }
  }

  /**
   * Upload a resume file to Supabase Storage
   */
  static async uploadResume(file: File, userId: string): Promise<ResumeUploadResult> {
    const validation = ResumeService.validateFile(file);
    if (!validation.valid) {
      return { success: false, error: validation.message };
    }

    try {
      // Create a unique file path
      const fileExt = file.name.split(".").pop()?.toLowerCase() || "pdf";
      const fileName = `${userId}-${Date.now()}.${fileExt}`;
      const filePath = `${userId}/${fileName}`;

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from(this.BUCKET_NAME)
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: true,
          contentType: file.type,
        });

      if (error) {
        console.error("[ResumeService] Upload error:", error);
        return {
          success: false,
          error: `Upload failed: ${error.message}`,
        };
      }

      // Get the public URL
      const { data: { publicUrl } } = supabase.storage
        .from(this.BUCKET_NAME)
        .getPublicUrl(filePath);

      return { success: true, url: publicUrl, filePath };
    } catch (error) {
      console.error("[ResumeService] Upload exception:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to upload resume. Please try again.",
      };
    }
  }

  /**
   * Save resume metadata to the database
   */
  static async saveResumeMetadata(
    userId: string,
    fileUrl: string,
    filePath: string,
    parsedData?: ParsedResumeData
  ): Promise<{ success: boolean; error?: string }> {
    try {
      // Insert into candidate_resumes table
      const { error: insertError } = await supabase
        .from("candidate_resumes")
        .insert({
          user_id: userId,
          file_path: filePath,
          parsed_skills: parsedData?.skills || [],
          parsed_experience_years: parsedData?.experience_years || 0,
        });

      if (insertError) {
        console.error("[ResumeService] Insert error:", insertError);
        return { success: false, error: `Failed to save resume metadata: ${insertError.message}` };
      }

      // Update candidate_profiles with resume URL
      const { error: updateError } = await supabase
        .from("candidate_profiles")
        .upsert({
          id: userId,
          resume_url: fileUrl,
          ...(parsedData && {
            skills: parsedData.skills,
            resume_parsed_data: {
              skills: parsedData.skills,
              experience_years: parsedData.experience_years,
            },
          }),
        });

      if (updateError) {
        console.error("[ResumeService] Update error:", updateError);
        return { success: false, error: `Failed to update profile: ${updateError.message}` };
      }

      return { success: true };
    } catch (error) {
      console.error("[ResumeService] Save metadata exception:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to save resume metadata",
      };
    }
  }

  /**
   * Get resume URL for a user
   */
  static async getResumeUrl(userId: string): Promise<string | null> {
    const { data, error } = await supabase
      .from("candidate_resumes")
      .select("file_path")
      .eq("user_id", userId)
      .single();

    if (error || !data) {
      return null;
    }

    return data.file_path;
  }

  /**
   * Delete a resume
   */
  static async deleteResume(userId: string): Promise<{ success: boolean; error?: string }> {
    try {
      // Get the file path first
      const { data: resumeData, error: fetchError } = await supabase
        .from("candidate_resumes")
        .select("file_path")
        .eq("user_id", userId)
        .single();

      if (fetchError || !resumeData) {
        return { success: false, error: "Resume not found" };
      }

      // Delete from storage
      const { error: deleteStorageError } = await supabase.storage
        .from(this.BUCKET_NAME)
        .remove([resumeData.file_path]);

      if (deleteStorageError) {
        console.error("[ResumeService] Storage delete error:", deleteStorageError);
        // Continue with database deletion even if storage fails
      }

      // Delete from database
      const { error: deleteDbError } = await supabase
        .from("candidate_resumes")
        .delete()
        .eq("user_id", userId);

      if (deleteDbError) {
        console.error("[ResumeService] Database delete error:", deleteDbError);
        return { success: false, error: `Failed to delete resume: ${deleteDbError.message}` };
      }

      return { success: true };
    } catch (error) {
      console.error("[ResumeService] Delete exception:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to delete resume",
      };
    }
  }
}