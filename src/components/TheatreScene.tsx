import styles from './TheatreScene.module.scss';

interface TheatreSceneProps {
  title?: string;
  children?: React.ReactNode;
}

// Главный компонент театральной сцены с драматической стилизацией
export default function TheatreScene({ title = "Theatre of Tragedy", children }: TheatreSceneProps) {
  return (
    <div className={styles.theatreScene}>
      <header className={styles.header}>
        <h1 className={styles.title} style={{ 
  color: '#8b5cf6',
  textShadow: '0 0 20px rgba(139, 92, 246, 0.5)'
}}>{title}</h1>
        <div className={styles.stage}></div>
      </header>
      <main className={styles.mainContent}>
        {children}
      </main>
      <footer className={styles.footer}>
        <p className={styles.footerText}>~ Драма продолжается ~</p>
      </footer>
</div>
  );
}
