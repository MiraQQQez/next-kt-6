'use client';

import styled, { keyframes } from 'styled-components';

// Анимация с помощью keyframes
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const glowAnimation = keyframes`
  0%, 100% {
    box-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
  }
  50% {
    box-shadow: 0 0 40px rgba(139, 92, 246, 0.8);
  }
`;

// Контейнер для демонстрации
const ShowcaseContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const ShowcaseTitle = styled.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3rem;
  background: linear-gradient(135deg, #8b5cf6, #a78bfa, #fbbf24);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${fadeIn} 1s ease-out;
`;

// Сетка для карточек
const CardGrid = styled.div<{ $columns?: number }>`
  display: grid;
  grid-template-columns: repeat(${props => props.$columns || 3}, 1fr);
  gap: 24px;
  margin-bottom: 3rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(${props => Math.min(props.$columns || 3, 2)}, 1fr);
  }
  
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

// Адаптивная карточка
const AdaptiveCard = styled.div<{ $color?: string; $size?: 'small' | 'medium' | 'large' }>`
  background: ${props => props.$color || '#1f2937'};
  border-radius: 12px;
  padding: ${props => {
    switch(props.$size) {
      case 'small': return '16px';
      case 'large': return '32px';
      default: return '24px';
    }
  }};
  border: 2px solid ${props => props.$color ? `${props.$color}80` : '#374151'};
  transition: all 0.3s ease;
  animation: ${fadeIn} 0.5s ease-out;
  animation-delay: ${props => props.$size === 'large' ? '0.2s' : '0s'};
  animation-fill-mode: both;
  
  &:hover {
    transform: translateY(-4px);
    border-color: ${props => props.$color || '#6b7280'};
    box-shadow: 0 10px 30px ${props => props.$color ? `${props.$color}40` : 'rgba(0, 0, 0, 0.3)'};
  }
`;

const CardTitle = styled.h3<{ $gradient?: boolean }>`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 12px;
  ${props => props.$gradient ? `
    background: linear-gradient(135deg, #8b5cf6, #fbbf24);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  ` : `
    color: #f3f4f6;
  `}
`;

const CardText = styled.p`
  color: #d1d5db;
  line-height: 1.6;
  margin: 0;
`;

// Динамическая кнопка с пропсами
const DynamicButton = styled.button<{ 
  $variant?: 'primary' | 'secondary' | 'ghost';
  $size?: 'sm' | 'md' | 'lg';
  $fullWidth?: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  width: ${props => props.$fullWidth ? '100%' : 'auto'};
  
  // Размеры
  ${props => {
    switch(props.$size) {
      case 'sm':
        return `
          padding: 8px 16px;
          font-size: 0.875rem;
        `;
      case 'lg':
        return `
          padding: 16px 32px;
          font-size: 1.125rem;
        `;
      default:
        return `
          padding: 12px 24px;
          font-size: 1rem;
        `;
    }
  }}
  
  // Варианты
  ${props => {
    switch(props.$variant) {
      case 'secondary':
        return `
          background: #374151;
          color: #f3f4f6;
          
          &:hover {
            background: #4b5563;
          }
        `;
      case 'ghost':
        return `
          background: transparent;
          color: #8b5cf6;
          border: 2px solid #8b5cf6;
          
          &:hover {
            background: #8b5cf6;
            color: white;
          }
        `;
      default:
        return `
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
          color: white;
          
          &:hover {
            transform: scale(1.05);
            box-shadow: 0 4px 20px rgba(139, 92, 246, 0.4);
          }
        `;
    }
  }}
`;

// Секция с кнопками
const ButtonSection = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: center;
  margin-top: 2rem;
`;

// Светящийся контейнер
const GlowContainer = styled.div`
  padding: 24px;
  background: #0f172a;
  border-radius: 16px;
  border: 1px solid #334155;
  animation: ${glowAnimation} 2s ease-in-out infinite;
`;

// Интерфейсы
interface StyledShowcaseProps {
  className?: string;
}

// Компонент демонстрации
export default function StyledShowcase({ className }: StyledShowcaseProps) {
  return (
    <ShowcaseContainer className={className}>
      <ShowcaseTitle>
        Styled Components в Next.js
      </ShowcaseTitle>
      
      <CardGrid $columns={3}>
        <AdaptiveCard $color="#8b5cf6" $size="large">
          <CardTitle $gradient>Динамические стили</CardTitle>
          <CardText>
            Styled Components позволяют изменять стили напрямую через пропсы, 
            создавая гибкие и переиспользуемые компоненты.
          </CardText>
        </AdaptiveCard>
        
        <AdaptiveCard $color="#f59e0b" $size="medium">
          <CardTitle>Адаптивный дизайн</CardTitle>
          <CardText>
            Встроенная поддержка медиа-запросов и адаптивных свойств 
            для создания отзывчивых интерфейсов.
          </CardText>
        </AdaptiveCard>
        
        <AdaptiveCard $color="#10b981" $size="small">
          <CardTitle>Анимации</CardTitle>
          <CardText>
            Создавайте сложные анимации с помощью keyframes 
            и применяйте их к любым компонентам.
          </CardText>
        </AdaptiveCard>
      </CardGrid>
      
      <GlowContainer>
        <CardTitle style={{ textAlign: 'center', marginBottom: '16px' }}>
          Динамические кнопки
        </CardTitle>
        <CardText style={{ textAlign: 'center', marginBottom: '24px' }}>
          Компоненты с множественными вариациями через пропсы
        </CardText>
        
        <ButtonSection>
          <DynamicButton $variant="primary" $size="sm">
            Маленькая
          </DynamicButton>
          <DynamicButton $variant="primary" $size="md">
            Средняя
          </DynamicButton>
          <DynamicButton $variant="primary" $size="lg">
            Большая
          </DynamicButton>
          <DynamicButton $variant="secondary" $size="md">
            Вторичная
          </DynamicButton>
          <DynamicButton $variant="ghost" $size="md">
            Призрачная
          </DynamicButton>
          <DynamicButton $variant="primary" $size="md" $fullWidth>
            Во всю ширину
          </DynamicButton>
        </ButtonSection>
      </GlowContainer>
    </ShowcaseContainer>
  );
}
