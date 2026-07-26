import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { CheckCircle2, Edit, Save, FileText, MapPin, Phone, Linkedin, Globe, Github, ArrowRight } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    headline: '',
    bio: '',
    location: '',
    phone: '',
    linkedin_url: '',
    portfolio_url: '',
    github_url: '',
  });

  useEffect(() => {
    if (user) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('candidate_profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      if (data) {
        setProfile(data);
        setFormData({
          headline: data.headline || '',
          bio: data.bio || '',
          location: data.location || '',
          phone: data.phone || '',
          linkedin_url: data.linkedin_url || '',
          portfolio_url: data.portfolio_url || '',
          github_url: data.github_url || '',
        });
      }
    } catch (error: any) {
      console.error('[Profile] Error fetching profile:', error);
      toast({
        title: 'Error loading profile',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const { error } = await supabase
        .from('candidate_profiles')
        .upsert({
          id: user.id,
          ...formData,
          updated_at: new Date().toISOString(),
        });

      if (error) throw error;

      setEditing(false);
      fetchProfile();
      toast({
        title: 'Profile saved',
        description: 'Your profile has been updated successfully',
      });
    } catch (error: any) {
      console.error('[Profile] Error saving profile:', error);
      toast({
        title: 'Error saving profile',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please log in to view your profile</h2>
          <p className="text-gray-600">You need to be authenticated to access your profile</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">My Profile</h1>
          <Button 
            variant="outline" 
            onClick={() => setEditing(!editing)}
            className="flex items-center gap-2"
          >
            {editing ? <Save className="h-4 w-4" /> : <Edit className="h-4 w-4" />}
            <span>{editing ? 'Cancel' : 'Edit Profile'}</span>
          </Button>
        </div>

        {!editing ? (
          profile ? (
            <div className="space-y-6">
              <Card className="border-none">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Edit className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-medium">{profile.headline || 'Add a headline'}</h2>
                  </CardTitle>
                  {profile.bio && (
                    <CardDescription className="mt-2">{profile.bio}</CardDescription>
                  )}
                </CardHeader>
              </Card>

              <div className="space-y-4">
                <Card className="border-none">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <h3 className="font-medium">Contact Information</h3>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {profile.location && (
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{profile.location}</span>
                      </div>
                    )}
                    {profile.phone && (
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{profile.phone}</span>
                      </div>
                    )}
                    {profile.linkedin_url && (
                      <div className="flex items-center gap-3">
                        <Linkedin className="h-4 w-4 text-muted-foreground" />
                        <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:underline">
                          LinkedIn
                        </a>
                      </div>
                    )}
                    {profile.portfolio_url && (
                      <div className="flex items-center gap-3">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <a href={profile.portfolio_url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:underline">
                          Portfolio
                        </a>
                      </div>
                    )}
                    {profile.github_url && (
                      <div className="flex items-center gap-3">
                        <Github className="h-4 w-4 text-muted-foreground" />
                        <a href={profile.github_url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:underline">
                          GitHub
                        </a>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No profile data found. Upload a resume to populate your profile or click Edit Profile to enter details.</p>
            </div>
          )
        ) : (
          <Card className="border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Edit className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-medium">Edit Profile</h2>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="headline">Headline</Label>
                  <Input
                    id="headline"
                    name="headline"
                    value={formData.headline}
                    onChange={handleChange}
                    placeholder="Professional headline or title"
                    className="w-full"
                  />
                </div>

                <div>
                  <Label htmlFor="bio">Bio / About Me</Label>
                  <Textarea
                    id="bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    placeholder="Tell us about your experience, skills, and career goals"
                    className="w-full"
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="City, Country"
                      className="w-full"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 123-4567"
                      className="w-full"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="linkedin_url">LinkedIn Profile</Label>
                  <Input
                    id="linkedin_url"
                    name="linkedin_url"
                    value={formData.linkedin_url}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/yourprofile"
                    className="w-full"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="portfolio_url">Portfolio Website</Label>
                  <Input
                    id="portfolio_url"
                    name="portfolio_url"
                    value={formData.portfolio_url}
                    onChange={handleChange}
                    placeholder="https://yourportfolio.com"
                    className="w-full"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="github_url">GitHub Profile</Label>
                  <Input
                    id="github_url"
                    name="github_url"
                    value={formData.github_url}
                    onChange={handleChange}
                    placeholder="https://github.com/yourusername"
                    className="w-full"
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setEditing(false)}>
                Cancel
              </Button>
              <Button onClick={handleSave} className="bg-primary">
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        )}
      </div>
    </div>
  );
}