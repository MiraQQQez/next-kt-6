import styles from './ProfileGallery.module.css';
import ProfileCard from './ProfileCard';

interface Profile {
  id: number;
  name: string;
  description: string;
  avatar: string;
  iconColor: string;
  bgColor: string;
  socialIcons?: { name: string; icon: string; url: string }[];
}

interface ProfileGalleryProps {
  profiles: Profile[];
  layout?: 'row' | 'column' | 'grid';
}

// Галерея карточек профилей с разной компоновкой
export default function ProfileGallery({ profiles, layout = 'grid' }: ProfileGalleryProps) {
  return (
    <div className={`${styles.gallery} ${styles[layout]}`}>
      {profiles.map((profile) => (
        <ProfileCard
          key={profile.id}
          name={profile.name}
          description={profile.description}
          avatar={profile.avatar}
          iconColor={profile.iconColor}
          bgColor={profile.bgColor}
          socialIcons={profile.socialIcons}
        />
      ))}
    </div>
  );
}
