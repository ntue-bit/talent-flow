import { supabase } from "@/integrations/supabase/client";

export interface ResumeUploadResult {
  success: boolean;
  url?: string;
  error?: string;
}

export interface ParsedResumeData {
  skills: string[];
  experience_years: number;
  text: string;
}

export class ResumeService {
  private static BUCKET_NAME = 'resumes';

  /**
   * Upload a resume file to Supabase Storage
   */
  static async uploadResume(file: File, userId: string): Promise<ResumeUploadResult> {
    try {
      // Create a unique file path
      const fileExt = file.name.split('.').pop();
      const fileName = `${userId}-${Date.now()}.${fileExt}`;
      const filePath = `${userId}/${fileName}`;

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from(this.BUCKET_NAME)
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true,
        });

      if (error) {
        console.error('[ResumeService] Upload error:', error);
        return { success: false, error: error.message };
      }

      // Get the public URL
      const { data: { publicUrl } } = supabase.storage
        .from(this.BUCKET_NAME)
        .getPublicUrl(filePath);

      return { success: true, url: publicUrl };
    } catch (error) {
      console.error('[ResumeService] Upload exception:', error);
      return { success: false, error: 'Failed to upload resume' };
    }
  }

  /**
   * Save resume metadata to the database
   */
  static async saveResumeMetadata(
    userId: string,
    fileUrl: string,
    parsedData?: ParsedResumeData
  ): Promise<boolean> {
    try {
      // Insert into candidate_resumes table
      const { error: insertError } = await supabase
        .from('candidate_resumes')
        .insert({
          user_id: userId,
          file_path: fileUrl,
          parsed_skills: parsedData?.skills || [],
          parsed_experience_years: parsedData?.experience_years || 0,
        });

      if (insertError) {
        console.error('[ResumeService] Insert error:', insertError);
        return false;
      }

      // Update candidate_profiles with resume URL
      const { error: updateError } = await supabase
        .from('candidate_profiles')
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
        console.error('[ResumeService] Update error:', updateError);
        return false;
      }

      return true;
    } catch (error) {
      console.error('[ResumeService] Save metadata exception:', error);
      return false;
    }
  }

  /**
   * Get resume URL for a user
   */
  static async getResumeUrl(userId: string): Promise<string | null> {
    const { data, error } = await supabase
      .from('candidate_resumes')
      .select('file_path')
      .eq('user_id', userId)
      .single();

    if (error || !data) {
      return null;
    }

    return data.file_path;
  }

  /**
   * Delete a resume
   */
  static async deleteResume(userId: string): Promise<boolean> {
    try {
      // Get the file path first
      const { data: resumeData, error: fetchError } = await supabase
        .from('candidate_resumes')
        .select('file_path')
        .eq('user_id', userId)
        .single();

      if (fetchError || !resumeData) {
        return false;
      }

      // Delete from storage
      const { error: deleteStorageError } = await supabase.storage
        .from(this.BUCKET_NAME)
        .remove([resumeData.file_path]);

      if (deleteStorageError) {
        console.error('[ResumeService] Storage delete error:', deleteStorageError);
      }

      // Delete from database
      const { error: deleteDbError } = await supabase
        .from('candidate_resumes')
        .delete()
        .eq('user_id', userId);

      if (deleteDbError) {
        console.error('[ResumeService] Database delete error:', deleteDbError);
        return false;
      }

      return true;
    } catch (error) {
      console.error('[ResumeService] Delete exception:', error);
      return false;
    }
  }
}