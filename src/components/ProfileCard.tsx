import styles from './ProfileCard.module.css';

interface ProfileCardProps {
  name: string;
  description: string;
  avatar: string;
  iconColor: string;
  bgColor: string;
  socialIcons?: { name: string; icon: string; url: string }[];
}

// Персональная карточка профиля с кастомизацией
export default function ProfileCard({ 
  name, 
  description, 
  avatar, 
  iconColor, 
  bgColor,
  socialIcons = []
}: ProfileCardProps) {
  return (
    <div className={styles.card} style={{ '--bg-color': bgColor, '--icon-color': iconColor } as React.CSSProperties}>
      <div className={styles.cardHeader}>
        <div className={styles.avatar}>
          <span className={styles.avatarIcon}>{avatar}</span>
        </div>
        <h3 className={styles.name}>{name}</h3>
      </div>
      
      <div className={styles.cardBody}>
        <p className={styles.description}>{description}</p>
        
        {socialIcons.length > 0 && (
          <div className={styles.socialRow}>
            {socialIcons.map((social, index) => (
              <a 
                key={index}
                href={social.url}
                className={styles.socialIcon}
                target="_blank"
                rel="noopener noreferrer"
                title={social.name}
              >
                <span>{social.icon}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
