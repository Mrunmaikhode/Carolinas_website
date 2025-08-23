'use client';

import React, { useState } from 'react';
import styles from '../styles/AnimatedButton.module.css';

interface AnimatedButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  size?: 'small' | 'medium' | 'large';
  textColor?: string;
  backgroundColor?: string;
  hoverTextColor?: string;
  hoverBackgroundColor?: string;
  borderRadius?: string;
  circleColor?: string;
  circleHoverColor?: string;
  arrowColor?: string;
  hoverScale?: number;
  borderWidth?: string;
  borderColor?: string;
  hoverBorderColor?: string;
  border?: string;
  className?: string; // Allow custom classes
  variant?: 'default' | 'outline' | 'secondary'; // Add variant prop
}

const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  onClick,
  size = 'medium',
  textColor,
  backgroundColor,
  hoverTextColor,
  hoverBackgroundColor,
  borderRadius,
  circleColor,
  circleHoverColor,
  arrowColor,
  hoverScale,
  borderWidth,
  borderColor,
  hoverBorderColor,
  border,
  className, // Custom classes
  variant = 'default', // Default to 'default' variant
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Default styles for the button
  const buttonStyle = {
    '--button-font-size': size === 'small' ? '14px' : size === 'large' ? '22px' : '18px',
    '--button-text-color': variant === 'outline' ? borderColor : textColor, // Use border color for outline
    '--button-bg-color': variant === 'outline' ? 'transparent' : backgroundColor, // Transparent for outline
    '--button-hover-text-color': hoverTextColor,
    '--button-hover-bg-color': variant === 'outline' ? hoverBorderColor : hoverBackgroundColor, // Hover styles for outline
    '--button-border-radius': borderRadius,
    '--circle-bg-color': circleColor,
    '--circle-hover-bg-color': circleHoverColor,
    '--arrow-hover-color': arrowColor,
    '--button-hover-transform': hoverScale ? `scale(${hoverScale})` : undefined,
    '--button-border-width': borderWidth || '2px',
    '--button-border-color': borderColor,
    '--button-hover-border-color': hoverBorderColor,
    '--button-border': border || `solid ${borderWidth || '2px'} ${borderColor || '#000'}`,
  } as React.CSSProperties;

  return (
    <button
      className={`${styles.animatedButton} ${variant === 'outline' ? styles.outline : ''} ${className}`} // Conditional class for outline
      style={buttonStyle}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className={styles.circle}>
        <span
          className={styles.arrow}
          style={{
            opacity: isHovered ? 1 : 0,
            transform: isHovered ? 'translateX(3px)' : 'translateX(0)',
          }}
        >
          →
        </span>
      </span>
      {children}
    </button>
  );
};

export default AnimatedButton;
