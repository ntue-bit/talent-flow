"import React, { useEffect, useState } from \"react\";
import { supabase } from \"@/integrations/supabase/client\";
import { useAuth } from \"@/hooks/use-auth\";
import { Button } from \"@/components/ui/button\";
import { showSuccess, showError } from \"@/utils/toast\";
import { CVUploadModal } from \"@/components/candidate/CVUploadModal\";
import type { User } from \"@supabase/supabase-js\";

export function ProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!user) {
      // Redirect to login if not authenticated
      window.location.href = \"/login\";
      return;
    }

    const fetchProfile = async () => {
      try {
        const { data, error } = await supabase
          .from(\"users\")
          .select(\"*\")
          .eq(\"id\", user.id)
          .single();

        if (error) throw error;
        setProfile(data);
      } catch (error) {
        console.error(\"Error fetching profile:\", error);
        showError(\"Failed to load profile\");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  if (loading) {
    return <div className=\"p-6 text-center\">Loading...</div>;
  }

  if (!user) {
    return <div className=\"p-6 text-center\">Please sign in to view your profile</div>;
  }

  return (
    <div className=\"max-w-2xl mx-auto p-6 space-y-6\">
      <div className=\"flex flex-col items-center\">
        {profile?.avatar_url ? (
          <img
            src={profile.avatar_url}
            alt={profile.full_name}
            className=\"w-20 h-20 rounded-full mb-4\"
          />
        ) : (
          <div className=\"w-20 h-20 bg-slate-300 rounded-full flex items-center justify-center mb-4\">
            <svg
              className=\"text-gray-500 w-12 h-12\"
              fill=\"none\"
              stroke=\"currentColor\"
              viewBox=\"0 0 24 24\"
            >
              <path
                strokeLinecap=\"round\"
                strokeLinejoin=\"round\"
                strokeWidth=\"2\"
                d=\"M20 21v-2a4 4 0 00-8 0v-2\"
              />
            </svg>
          </div>
        )}

        <h1 className=\"text-2xl font-bold text-white\">
          {profile.full_name}
        </h1>
        <p className=\"text-slate-300\">
          {profile.email}
        </p>

        <Button
          variant=\"primary\"
          size=\"lg\"
          className=\"mt-4\"
          onClick={() => setShowModal(true)}
        >
          Upload CV
        </Button>

        <Button
          variant=\"secondary\"
          size=\"sm\"
          className=\"mt-2\"
          onClick={() => window.location.href = \"/dashboard\"}
        >
          Back to Dashboard
        </Button>

        {/* Employer-specific features */}
        {user.role === \"employer\" && (
          <div className=\"mt-6\">
            <h2 className=\"text-xl font-semibold\">Employer Tools</h2>
            <Button
              variant=\"primary\"
              size=\"lg\"
              className=\"mt-4\"
              onClick={() => window.location.href = \"/employer/dashboard\"}
            >
              Manage Jobs
            </Button>
            <Button
              variant=\"secondary\"
              size=\"sm\"
              className=\"mt-2\"
              onClick={() => window.location.href = \"/employer/jobs\"}
            >
              View Applications
            </Button>
          </div>
        )}

        {showModal && (
          <CVUploadModal />
        )}
      </div>
    </div>
  );
}

export default ProfilePage;