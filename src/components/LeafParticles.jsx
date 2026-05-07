import { useEffect, useRef } from 'react';

const LEAF_PATHS = [
  'M10,0 Q20,5 15,15 Q10,25 0,20 Q-5,10 5,3 Z',
  'M0,10 Q5,0 15,2 Q25,5 20,15 Q15,25 5,20 Z',
  'M5,0 Q15,0 18,8 Q20,16 12,18 Q4,20 1,12 Q-2,4 5,0 Z',
];

export default function LeafParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    const leaves = [];
    const W = () => canvas.width;
    const H = () => canvas.height;

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 22; i++) {
      leaves.push({
        x: Math.random() * 2000,
        y: Math.random() * 800,
        size: 10 + Math.random() * 16,
        speed: 0.2 + Math.random() * 0.5,
        drift: (Math.random() - 0.5) * 0.3,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.01,
        opacity: 0.05 + Math.random() * 0.12,
        pathIdx: Math.floor(Math.random() * LEAF_PATHS.length),
      });
    }

    function draw() {
      ctx.clearRect(0, 0, W(), H());
      leaves.forEach((leaf) => {
        ctx.save();
        ctx.translate(leaf.x, leaf.y);
        ctx.rotate(leaf.rot);
        ctx.scale(leaf.size / 20, leaf.size / 20);
        ctx.globalAlpha = leaf.opacity;
        ctx.fillStyle = '#2D5016';
        const p = new Path2D(LEAF_PATHS[leaf.pathIdx]);
        ctx.fill(p);
        ctx.restore();

        leaf.y -= leaf.speed;
        leaf.x += leaf.drift;
        leaf.rot += leaf.rotSpeed;
        if (leaf.y < -40) {
          leaf.y = H() + 20;
          leaf.x = Math.random() * W();
        }
        if (leaf.x < -40) leaf.x = W() + 20;
        if (leaf.x > W() + 40) leaf.x = -20;
      });
      animId = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
