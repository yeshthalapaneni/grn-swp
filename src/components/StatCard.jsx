import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

function useCountUp(target, duration = 2000, started = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(parseFloat(start.toFixed(1)));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, started]);
  return count;
}

export default function StatCard({ value, suffix = '', label, icon, color = 'forest', large = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useCountUp(value, 1800, inView);
  const Icon = Icons[icon] || Icons.BarChart2;

  const colorMap = {
    forest: 'bg-forest/10 text-forest',
    amber: 'bg-amber/10 text-amber',
    green: 'bg-green/10 text-green',
    earth: 'bg-earth/20 text-earth',
  };

  return (
    <div ref={ref} className={`bg-surface rounded-2xl shadow-card p-6 flex flex-col items-center text-center
      hover:shadow-hover transition-all duration-200 hover:-translate-y-1 ${large ? 'p-8' : ''}`}>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${colorMap[color] || colorMap.forest}`}>
        <Icon size={22} />
      </div>
      <div className={`font-display font-bold text-bark leading-none mb-2 ${large ? 'text-5xl' : 'text-4xl'}`}>
        {value < 10 ? count.toFixed(1) : Math.round(count)}{suffix}
      </div>
      <p className="text-bark/65 text-sm font-sans leading-snug max-w-[160px]">{label}</p>
    </div>
  );
}
