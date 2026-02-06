'use client';

import styles from './Curtain.module.css';
import { useState } from 'react';

interface CurtainProps {
  isOpen?: boolean;
  onToggle?: () => void;
  children?: React.ReactNode;
}

// Компонент театрального занавеса с анимацией открытия/закрытия
export default function Curtain({ isOpen = false, onToggle, children }: CurtainProps) {
  const [open, setOpen] = useState(isOpen);

  const handleToggle = () => {
    const newState = !open;
    setOpen(newState);
    onToggle?.();
  };

  return (
    <div className={styles.curtainContainer}>
      <div className={`${styles.curtain} ${open ? styles.open : ''}`}>
        <div className={styles.curtainLeft}></div>
        <div className={styles.curtainRight}></div>
        <div className={styles.curtainTop}></div>
      </div>
      
      <button 
        className={styles.curtainButton}
        onClick={handleToggle}
        aria-label={open ? "Закрыть занавес" : "Открыть занавес"}
      >
        {open ? "✕ Закрыть" : "▶ Открыть"}
      </button>
      
      <div className={styles.stageContent}>
        {children}
      </div>
    </div>
  );
}
