
import { useEffect, useState } from 'react';

export default function AnimatedBubbles() {
  const [bubbles, setBubbles] = useState([
    { id: 1, x: 20, y: 80, size: 60, speed: 0.5 },
    { id: 2, x: 70, y: 60, size: 40, speed: 0.7 },
    { id: 3, x: 40, y: 90, size: 50, speed: 0.6 }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setBubbles(prevBubbles => 
        prevBubbles.map(bubble => ({
          ...bubble,
          y: bubble.y <= 10 ? 100 : bubble.y - bubble.speed,
          x: bubble.x + Math.sin(Date.now() * 0.001 + bubble.id) * 0.2
        }))
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {bubbles.map(bubble => (
        <div
          key={bubble.id}
          className="absolute rounded-full opacity-20 animate-pulse"
          style={{
            left: `${bubble.x}%`,
            bottom: `${bubble.y}%`,
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            background: `linear-gradient(135deg, #e74266, #d4af37)`,
            transform: `translateY(${Math.sin(Date.now() * 0.002 + bubble.id) * 10}px)`,
            transition: 'all 0.1s ease-out'
          }}
        />
      ))}
    </div>
  );
}
