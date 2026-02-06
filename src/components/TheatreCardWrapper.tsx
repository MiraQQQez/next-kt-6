'use client';

import StyledTheatreCard from './StyledTheatreCard';

// Клиентская обертка для карточек театра
interface TheatreCardWrapperProps {
  icon: string;
  title: string;
  description: string;
  accent?: boolean;
  largeText?: boolean;
}

export default function TheatreCardWrapper({
  icon,
  title,
  description,
  accent = false,
  largeText = false
}: TheatreCardWrapperProps) {
  const handlePrimaryClick = () => {
    alert(`Приобрести билет: ${title}`);
  };

  const handleSecondaryClick = () => {
    alert(`Подробнее: ${title}`);
  };

  return (
    <StyledTheatreCard
      icon={icon}
      title={title}
      description={description}
      accent={accent}
      largeText={largeText}
      onPrimaryClick={handlePrimaryClick}
      onSecondaryClick={handleSecondaryClick}
    />
  );
}
