import { motion } from 'framer-motion';

export default function Timeline({ events }) {
  return (
    <div className="relative">
      <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-forest/20 -translate-x-1/2" />
      <div className="space-y-8">
        {events.map((event, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: i * 0.05, ease: 'easeOut' }}
            className={`relative flex items-start gap-6 md:gap-0
              ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} pl-14 md:pl-0`}
          >
            {/* Year bubble */}
            <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-12 h-12 bg-forest rounded-full flex items-center justify-center shadow-card z-10 flex-shrink-0">
              <span className="text-cream text-xs font-sans font-bold leading-tight text-center px-1">
                {event.year}
              </span>
            </div>

            {/* Content card */}
            <div className={`md:w-5/12 ${i % 2 === 0 ? 'md:pr-10' : 'md:pl-10'}`}>
              <div className="bg-surface rounded-xl p-4 shadow-soft hover:shadow-card transition-shadow">
                <h4 className="font-display font-semibold text-bark text-base mb-1">{event.event}</h4>
                {event.detail && (
                  <p className="text-bark/70 text-sm leading-relaxed">{event.detail}</p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
