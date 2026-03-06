import { motion } from 'framer-motion';

interface StorySectionProps {
  title: string;
  content: string;
}

export function StorySection({ title, content }: StorySectionProps) {
  return (
    <section className="py-24 px-4 bg-white/60 backdrop-blur-sm">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-stone-800 mb-8 italic">
            {title}
          </h2>
          <div className="w-24 h-1 bg-stone-300 mx-auto mb-12"></div>
          <p className="text-lg md:text-xl text-stone-600 leading-relaxed font-light">
            {content}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
