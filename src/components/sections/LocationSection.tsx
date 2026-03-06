import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { Button } from '../ui/Button';

interface LocationSectionProps {
  venue: string;
}

export function LocationSection({ venue }: LocationSectionProps) {
  return (
    <section id="location" className="py-24 px-4 bg-stone-50/80 backdrop-blur-sm">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-stone-100 rounded-full">
              <MapPin className="w-8 h-8 text-stone-600" />
            </div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-serif text-stone-800 mb-6">
            The Venue
          </h2>
          
          <h3 className="text-2xl md:text-3xl font-medium text-stone-700 mb-4">
            {venue}
          </h3>
          
          <p className="text-lg text-stone-600 mb-8 max-w-xl mx-auto">
            Join us at this beautiful historic resort in the heart of wine country. 
            The ceremony will be held outdoors in the Vintner's Garden, followed by 
            cocktails on the terrace and reception in the Grand Ballroom.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <Button 
              variant="primary"
              className="group min-w-[200px]"
              onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`, '_blank')}
            >
              <span className="flex items-center justify-center gap-2">
                <Navigation className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
                Get Directions
              </span>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
