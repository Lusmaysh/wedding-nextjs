import { motion } from 'framer-motion';
import { Scene3D } from './Scene3D';
import { Button } from '../ui/Button';
import { Calendar, Heart } from 'lucide-react';

interface HeroSectionProps {
  brideName?: string;
  groomName?: string;
  date?: string;
  venue?: string;
}

export function HeroSection({ 
  brideName = "Sarah", 
  groomName = "James", 
  date = "2026-09-24", 
  venue = "Napa Valley, CA" 
}: HeroSectionProps) {
  const formattedDate = new Date(date).toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-stone-500 uppercase tracking-[0.2em] text-sm mb-4 font-medium flex items-center justify-center gap-2">
            <Heart className="w-4 h-4 text-stone-400" />
            Save the Date
            <Heart className="w-4 h-4 text-stone-400" />
          </h2>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-serif text-stone-800 mb-6 tracking-tight px-2 leading-tight">
            {brideName} <span className="block sm:inline text-stone-400">&</span> {groomName}
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col items-center gap-4 w-full"
        >
          <p className="text-lg sm:text-xl md:text-2xl text-stone-600 font-light italic mb-8 flex flex-col sm:flex-row items-center gap-2 bg-white/50 px-6 py-3 rounded-2xl sm:rounded-full backdrop-blur-sm text-center">
            <span className="flex items-center gap-2">
              <Calendar className="w-5 h-5 opacity-50" />
              {formattedDate}
            </span>
            <span className="hidden sm:inline">•</span>
            <span>{venue}</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-8 sm:px-0">
            <Button 
              variant="primary"
              className="w-full sm:w-auto"
              onClick={() => document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Venue
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
