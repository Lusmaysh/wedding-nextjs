import { useState, useEffect } from 'react';
import { HeroSection } from './components/hero/HeroSection';
import { Scene3D } from './components/hero/Scene3D';
import { StorySection } from './components/sections/StorySection';
import { ScheduleSection } from './components/sections/ScheduleSection';
import { LocationSection } from './components/sections/LocationSection';
import { AdminDashboard } from './components/admin/AdminDashboard';
import initialWeddingData from './content/wedding.json';
import { WeddingData } from './types/wedding';
import { Settings } from 'lucide-react';

export default function App() {
  const [weddingData, setWeddingData] = useState<WeddingData>(initialWeddingData);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('weddingData');
    if (savedData) {
      try {
        setWeddingData(JSON.parse(savedData));
      } catch (e) {
        console.error('Failed to parse saved wedding data', e);
      }
    }
  }, []);

  // Update document title when names change
  useEffect(() => {
    document.title = `${weddingData.brideName} & ${weddingData.groomName} - Our Wedding`;
  }, [weddingData.brideName, weddingData.groomName]);

  const handleSaveData = (newData: WeddingData) => {
    setWeddingData(newData);
    localStorage.setItem('weddingData', JSON.stringify(newData));
  };

  return (
    <main className="min-h-screen bg-transparent font-sans selection:bg-stone-200 selection:text-stone-800 relative">
      <Scene3D className="bg-stone-100" />
      
      {/* Pass data to components if they accept props, otherwise we might need to update them to accept props */}
      {/* Currently HeroSection reads from props? No, it needs to be updated. */}
      {/* Let's pass data via props or context. For simplicity, let's update HeroSection to accept props. */}
      
      <HeroSection 
        brideName={weddingData.brideName}
        groomName={weddingData.groomName}
        date={weddingData.weddingDate}
        venue={weddingData.venue}
      />
      
      <div id="story">
        <StorySection 
          title={weddingData.story.title} 
          content={weddingData.story.content} 
        />
      </div>
      
      <LocationSection venue={weddingData.venue} />
      
      <div id="schedule">
        <ScheduleSection schedule={weddingData.schedule} />
      </div>
      
      <footer className="py-12 bg-stone-900 text-stone-400 text-center text-sm relative group">
        <p className="font-serif italic text-lg mb-2">
          {weddingData.brideName} & {weddingData.groomName}
        </p>
        <p className="opacity-60">
          {new Date(weddingData.weddingDate).toLocaleDateString(undefined, { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })} • {weddingData.venue}
        </p>
        
        {/* Secret Admin Button */}
        <button 
          onClick={() => setIsAdminOpen(true)}
          className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-50 hover:!opacity-100 transition-opacity p-2 rounded-full bg-stone-800 text-stone-400"
          title="Edit Content"
        >
          <Settings className="w-4 h-4" />
        </button>
      </footer>

      {isAdminOpen && (
        <AdminDashboard 
          data={weddingData} 
          onSave={handleSaveData} 
          onClose={() => setIsAdminOpen(false)} 
        />
      )}
    </main>
  );
}
