import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useEffect, useState } from 'react';

export default function ProfileSettings() {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState<any>(null);

  useEffect(() => {
    if (!user) return;
    const fetchProfile = async () => {
      const { data, error } = await supabase
        .from('candidate_profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      if (error) throw error;
      setProfileData(data);
    };
    fetchProfile();
  }, [user]);

  const exportData = async () => {
    if (!profileData) return;
    const blob = new Blob([JSON.stringify(profileData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${user?.email}-profile.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: 'Exported', description: 'Your data has been downloaded.' });
  };

  const deleteAccount = async () => {
    if (!user) return;
    if (!confirm('Are you sure you want to delete your account? This action is irreversible.')) return;
    // Delete profile
    await supabase.from('candidate_profiles').delete().eq('id', user.id);
    // Delete resumes
    await supabase.from('candidate_resumes').delete().eq('user_id', user.id);
    // Delete applications
    await supabase.from('applications').delete().eq('user_id', user.id);
    // Delete user
    await supabase.auth.admin.deleteUser(user.id);
    toast({ title: 'Account deleted', description: 'You have been removed from the system.' });
    window.location.reload();
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <h2 className="text-2xl font-semibold mb-4">Data Control Panel</h2>
      <div className="space-y-4">
        <Button onClick={exportData} variant="outline">
          Export My Data
        </Button>
        <Button onClick={deleteAccount} variant="destructive">
          Request Account Deletion
        </Button>
      </div>
    </div>
  );
}