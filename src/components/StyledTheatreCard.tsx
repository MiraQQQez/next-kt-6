'use client';

import styled from 'styled-components';

// Styled Components для театральной карточки
const CardContainer = styled.div`
  background: linear-gradient(135deg, #1a1a1a 0%, #2d0505 100%);
  border-radius: 16px;
  padding: 32px;
  margin: 20px;
  box-shadow: 0 10px 40px rgba(139, 0, 0, 0.3);
  border: 2px solid #d4af37;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 50px rgba(139, 0, 0, 0.4);
    border-color: #fbbf24;
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.2), transparent);
    transition: left 0.5s ease;
  }
  
  &:hover::before {
    left: 100%;
  }
`;

const CardHeader = styled.div`
  text-align: center;
  margin-bottom: 24px;
`;

const CardIcon = styled.div`
  width: 80px;
  height: 80px;
  margin: 0 auto 16px;
  background: linear-gradient(135deg, #d4af37 0%, #fbbf24 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  box-shadow: 0 4px 20px rgba(212, 175, 55, 0.4);
  animation: pulse 2s infinite;
  
  @keyframes pulse {
    0% {
      transform: scale(1);
      box-shadow: 0 4px 20px rgba(212, 175, 55, 0.4);
    }
    50% {
      transform: scale(1.05);
      box-shadow: 0 6px 30px rgba(212, 175, 55, 0.6);
    }
    100% {
      transform: scale(1);
      box-shadow: 0 4px 20px rgba(212, 175, 55, 0.4);
    }
  }
`;

const CardTitle = styled.h3<{ $accent?: boolean }>`
  font-size: ${props => props.$accent ? '2rem' : '1.5rem'};
  color: ${props => props.$accent ? '#fbbf24' : '#d4af37'};
  margin: 0;
  font-weight: ${props => props.$accent ? '800' : '600'};
  text-shadow: 0 2px 10px rgba(212, 175, 55, 0.3);
`;

const CardDescription = styled.p<{ $large?: boolean }>`
  color: #e5e7eb;
  line-height: ${props => props.$large ? '1.8' : '1.6'};
  font-size: ${props => props.$large ? '1.1rem' : '1rem'};
  text-align: center;
  margin: 16px 0;
`;

const CardFooter = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 24px;
`;

const StyledButton = styled.button<{ $variant?: 'primary' | 'secondary' | 'accent' }>`
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 1rem;
  
  ${props => {
    switch(props.$variant) {
      case 'secondary':
        return `
          background: transparent;
          color: #d4af37;
          border: 2px solid #d4af37;
          
          &:hover {
            background: #d4af37;
            color: #1a1a1a;
          }
        `;
      case 'accent':
        return `
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
          color: #1a1a1a;
          
          &:hover {
            transform: scale(1.05);
            box-shadow: 0 4px 20px rgba(251, 191, 36, 0.4);
          }
        `;
      default:
        return `
          background: linear-gradient(135deg, #8b0000 0%, #dc2626 100%);
          color: #ffffff;
          
          &:hover {
            background: linear-gradient(135deg, #dc2626 0%, #ef4444 100%);
          }
        `;
    }
  }}
  
  &:active {
    transform: scale(0.98);
  }
`;

const DecorativeLine = styled.div`
  height: 2px;
  background: linear-gradient(90deg, transparent, #d4af37, transparent);
  margin: 20px 0;
`;

// Интерфейсы для пропсов
interface StyledTheatreCardProps {
  icon: string;
  title: string;
  description: string;
  accent?: boolean;
  largeText?: boolean;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

// Компонент с Styled Components
export default function StyledTheatreCard({
  icon,
  title,
  description,
  accent = false,
  largeText = false,
  onPrimaryClick,
  onSecondaryClick
}: StyledTheatreCardProps) {
  return (
    <CardContainer>
      <CardHeader>
        <CardIcon>{icon}</CardIcon>
        <CardTitle $accent={accent}>{title}</CardTitle>
      </CardHeader>
      
      <DecorativeLine />
      
      <CardDescription $large={largeText}>
        {description}
      </CardDescription>
      
      <DecorativeLine />
      
      <CardFooter>
        <StyledButton $variant="primary" onClick={onPrimaryClick}>
          Действие
        </StyledButton>
        {onSecondaryClick && (
          <StyledButton $variant="secondary" onClick={onSecondaryClick}>
            Подробнее
          </StyledButton>
        )}
      </CardFooter>
    </CardContainer>
  );
}
