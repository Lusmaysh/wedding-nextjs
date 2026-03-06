import { useState, useEffect } from 'react';
import { WeddingData } from '../../types/wedding';
import { Button } from '../ui/Button';
import { Save, RotateCcw, X, Plus, Trash2, Github, Loader2 } from 'lucide-react';

interface AdminDashboardProps {
  data: WeddingData;
  onSave: (newData: WeddingData) => void;
  onClose: () => void;
}

interface GithubConfig {
  token: string;
  owner: string;
  repo: string;
  branch: string;
}

export function AdminDashboard({ data, onSave, onClose }: AdminDashboardProps) {
  const [formData, setFormData] = useState<WeddingData>(data);
  const [isDirty, setIsDirty] = useState(false);
  const [showGithubConfig, setShowGithubConfig] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [githubConfig, setGithubConfig] = useState<GithubConfig>({
    token: '',
    owner: '',
    repo: '',
    branch: 'main'
  });

  useEffect(() => {
    setFormData(data);
    const savedConfig = localStorage.getItem('githubConfig');
    if (savedConfig) {
      setGithubConfig(JSON.parse(savedConfig));
    }
  }, [data]);

  const handleChange = (field: keyof WeddingData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setIsDirty(true);
  };

  const handleStoryChange = (field: keyof WeddingData['story'], value: string) => {
    setFormData(prev => ({
      ...prev,
      story: { ...prev.story, [field]: value }
    }));
    setIsDirty(true);
  };

  const handleScheduleChange = (index: number, field: keyof WeddingData['schedule'][0], value: string) => {
    const newSchedule = [...formData.schedule];
    newSchedule[index] = { ...newSchedule[index], [field]: value };
    setFormData(prev => ({ ...prev, schedule: newSchedule }));
    setIsDirty(true);
  };

  const addScheduleItem = () => {
    setFormData(prev => ({
      ...prev,
      schedule: [...prev.schedule, { time: '', event: '', description: '' }]
    }));
    setIsDirty(true);
  };

  const removeScheduleItem = (index: number) => {
    setFormData(prev => ({
      ...prev,
      schedule: prev.schedule.filter((_, i) => i !== index)
    }));
    setIsDirty(true);
  };

  const handleGithubConfigChange = (field: keyof GithubConfig, value: string) => {
    const newConfig = { ...githubConfig, [field]: value };
    setGithubConfig(newConfig);
    localStorage.setItem('githubConfig', JSON.stringify(newConfig));
  };

  const saveToGithub = async () => {
    if (!githubConfig.token || !githubConfig.owner || !githubConfig.repo) {
      alert('Please configure GitHub settings first.');
      setShowGithubConfig(true);
      return;
    }

    setIsSaving(true);
    try {
      const path = 'src/content/wedding.json';
      const url = `https://api.github.com/repos/${githubConfig.owner}/${githubConfig.repo}/contents/${path}`;
      
      // 1. Get current file SHA
      const getResponse = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${githubConfig.token}`,
          'Accept': 'application/vnd.github.v3+json',
        }
      });

      if (!getResponse.ok) {
        throw new Error('Failed to fetch file info from GitHub');
      }

      const fileData = await getResponse.json();
      const sha = fileData.sha;

      // 2. Update file
      const content = btoa(JSON.stringify(formData, null, 2));
      const putResponse = await fetch(url, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${githubConfig.token}`,
          'Accept': 'application/vnd.github.v3+json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: 'Update wedding content via CMS',
          content: content,
          sha: sha,
          branch: githubConfig.branch || 'main'
        })
      });

      if (!putResponse.ok) {
        throw new Error('Failed to update file on GitHub');
      }

      alert('Successfully saved to GitHub!');
    } catch (error) {
      console.error('GitHub save error:', error);
      alert('Error saving to GitHub: ' + (error instanceof Error ? error.message : String(error)));
    } finally {
      setIsSaving(false);
    }
  };

  const handleSave = async () => {
    // Save locally first
    onSave(formData);
    setIsDirty(false);

    // If GitHub is configured, try to save there too
    if (githubConfig.token && githubConfig.owner && githubConfig.repo) {
      await saveToGithub();
    } else {
      alert('Changes saved locally! To save to GitHub, please configure the settings.');
      setShowGithubConfig(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-100 overflow-y-auto overscroll-contain">
      <div className="container mx-auto px-4 py-4 md:py-8 max-w-4xl min-h-screen flex flex-col">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-8 sticky top-0 bg-stone-100 py-4 z-10 border-b border-stone-200 gap-4">
          <h1 className="text-2xl md:text-3xl font-serif text-stone-800">Content Manager</h1>
          <div className="flex gap-2 w-full md:w-auto">
            <Button 
              variant="outline" 
              onClick={() => setShowGithubConfig(!showGithubConfig)} 
              className="flex-1 md:flex-none justify-center items-center gap-2 text-sm"
            >
              <Github className="w-4 h-4" /> {showGithubConfig ? 'Hide Config' : 'Config'}
            </Button>
            <Button variant="outline" onClick={onClose} className="flex-1 md:flex-none justify-center items-center gap-2 text-sm">
              <X className="w-4 h-4" /> Close
            </Button>
            <Button 
              variant="primary" 
              onClick={handleSave} 
              disabled={!isDirty && !showGithubConfig}
              className={`flex-1 md:flex-none justify-center items-center gap-2 text-sm ${(!isDirty && !showGithubConfig) ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save
            </Button>
          </div>
        </div>

        <div className="space-y-6 md:space-y-8 bg-white p-4 md:p-8 rounded-xl shadow-sm flex-1">
          
          {/* GitHub Config Section */}
          {showGithubConfig && (
            <section className="bg-stone-50 p-6 rounded-lg border border-stone-200 mb-8">
              <h2 className="text-lg font-medium text-stone-700 mb-4 flex items-center gap-2">
                <Github className="w-5 h-5" /> GitHub Configuration
              </h2>
              <p className="text-sm text-stone-500 mb-4">
                Configure this to save changes directly to your GitHub repository. 
                You'll need a Personal Access Token with 'repo' or 'contents' permissions.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-stone-600 mb-1">Personal Access Token</label>
                  <input
                    type="password"
                    value={githubConfig.token}
                    onChange={(e) => handleGithubConfigChange('token', e.target.value)}
                    placeholder="ghp_..."
                    className="w-full px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-stone-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-1">Repository Owner</label>
                  <input
                    type="text"
                    value={githubConfig.owner}
                    onChange={(e) => handleGithubConfigChange('owner', e.target.value)}
                    placeholder="username"
                    className="w-full px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-stone-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-1">Repository Name</label>
                  <input
                    type="text"
                    value={githubConfig.repo}
                    onChange={(e) => handleGithubConfigChange('repo', e.target.value)}
                    placeholder="repo-name"
                    className="w-full px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-stone-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-1">Branch</label>
                  <input
                    type="text"
                    value={githubConfig.branch}
                    onChange={(e) => handleGithubConfigChange('branch', e.target.value)}
                    placeholder="main"
                    className="w-full px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-stone-400 outline-none"
                  />
                </div>
              </div>
            </section>
          )}

          {/* General Info */}
          <section>
            <h2 className="text-lg md:text-xl font-medium text-stone-700 mb-4 border-b pb-2">General Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">Groom's Name</label>
                <input
                  type="text"
                  value={formData.groomName}
                  onChange={(e) => handleChange('groomName', e.target.value)}
                  className="w-full px-4 py-3 md:py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-stone-400 outline-none text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">Bride's Name</label>
                <input
                  type="text"
                  value={formData.brideName}
                  onChange={(e) => handleChange('brideName', e.target.value)}
                  className="w-full px-4 py-3 md:py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-stone-400 outline-none text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">Wedding Date</label>
                <input
                  type="datetime-local"
                  value={formData.weddingDate.slice(0, 16)} // Format for datetime-local
                  onChange={(e) => handleChange('weddingDate', new Date(e.target.value).toISOString())}
                  className="w-full px-4 py-3 md:py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-stone-400 outline-none text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">Venue</label>
                <input
                  type="text"
                  value={formData.venue}
                  onChange={(e) => handleChange('venue', e.target.value)}
                  className="w-full px-4 py-3 md:py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-stone-400 outline-none text-base"
                />
              </div>
            </div>
          </section>

          {/* Story Section */}
          <section>
            <h2 className="text-lg md:text-xl font-medium text-stone-700 mb-4 border-b pb-2">Our Story</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">Title</label>
                <input
                  type="text"
                  value={formData.story.title}
                  onChange={(e) => handleStoryChange('title', e.target.value)}
                  className="w-full px-4 py-3 md:py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-stone-400 outline-none text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">Content</label>
                <textarea
                  value={formData.story.content}
                  onChange={(e) => handleStoryChange('content', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 md:py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-stone-400 outline-none text-base"
                />
              </div>
            </div>
          </section>

          {/* Schedule Section */}
          <section>
            <div className="flex justify-between items-center mb-4 border-b pb-2">
              <h2 className="text-lg md:text-xl font-medium text-stone-700">Event Schedule</h2>
              <button 
                onClick={addScheduleItem}
                className="px-3 py-2 bg-stone-100 rounded-lg text-sm text-stone-700 hover:bg-stone-200 flex items-center gap-1 font-medium"
              >
                <Plus className="w-4 h-4" /> Add Event
              </button>
            </div>
            
            <div className="space-y-6">
              {formData.schedule.map((item, index) => (
                <div key={index} className="p-4 bg-stone-50 rounded-lg border border-stone-200 relative group">
                  <button 
                    onClick={() => removeScheduleItem(index)}
                    className="absolute top-2 right-2 p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                    title="Remove Event"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 md:mt-0">
                    <div>
                      <label className="block text-xs font-medium text-stone-500 mb-1">Time</label>
                      <input
                        type="text"
                        value={item.time}
                        onChange={(e) => handleScheduleChange(index, 'time', e.target.value)}
                        className="w-full px-3 py-3 md:py-2 rounded border border-stone-300 text-base md:text-sm"
                        placeholder="e.g. 4:00 PM"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-500 mb-1">Event Name</label>
                      <input
                        type="text"
                        value={item.event}
                        onChange={(e) => handleScheduleChange(index, 'event', e.target.value)}
                        className="w-full px-3 py-3 md:py-2 rounded border border-stone-300 text-base md:text-sm"
                        placeholder="e.g. Ceremony"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-500 mb-1">Location/Description</label>
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => handleScheduleChange(index, 'description', e.target.value)}
                        className="w-full px-3 py-3 md:py-2 rounded border border-stone-300 text-base md:text-sm"
                        placeholder="e.g. Main Garden"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
