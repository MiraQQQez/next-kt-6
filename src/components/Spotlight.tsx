'use client';

import styles from './Spotlight.module.css';
import { useState, useEffect } from 'react';

interface SpotlightProps {
  target?: string;
  intensity?: number;
  color?: string;
  children?: React.ReactNode;
}

// Компонент театрального прожектора с анимированным световым лучом
export default function Spotlight({ target = "center", intensity = 70, color = "#fffacd", children }: SpotlightProps) {
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    // Автоматическое движение прожектора
    const interval = setInterval(() => {
      setIsMoving(true);
      setPosition({
        x: 30 + Math.random() * 40,
        y: 30 + Math.random() * 40
      });
      
      setTimeout(() => setIsMoving(false), 2000);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.spotlightContainer}>
      <div 
        className={`${styles.spotlight} ${isMoving ? styles.moving : ''}`}
        style={{
          '--spotlight-x': `${position.x}%`,
          '--spotlight-y': `${position.y}%`,
          '--spotlight-intensity': `${intensity}%`,
          '--spotlight-color': color,
        } as React.CSSProperties}
      >
        <div className={styles.lightBeam}></div>
        <div className={styles.lightCore}></div>
        <div className={styles.lightParticles}>
          {[...Array(8)].map((_, i) => (
            <div key={i} className={styles.particle}></div>
          ))}
        </div>
      </div>
      
      <div className={styles.spotlightContent}>
        {children}
      </div>
      
      <div className={styles.spotlightControls}>
        <button 
          className={styles.controlButton}
          onClick={() => setPosition({ x: Math.random() * 100, y: Math.random() * 100 })}
        >
          🎭 Случайная позиция
        </button>
      </div>
    </div>
  );
}
