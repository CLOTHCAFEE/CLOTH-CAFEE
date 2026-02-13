
import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "h-16", showText = true }) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <svg 
        viewBox="0 0 300 160" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
      >
        {/* Left Stylized C */}
        <path 
          d="M120 40C95 40 75 55 75 80C75 105 95 120 120 120H155L140 105H120C108 105 92 95 92 80C92 65 108 55 120 55H138L155 40H120Z" 
          fill="#D4A373" 
        />
        {/* Right Stylized Flipped C */}
        <path 
          d="M180 40C205 40 225 55 225 80C225 105 205 120 180 120H145L160 105H180C192 105 208 95 208 80C208 65 192 55 180 55H162L145 40H180Z" 
          fill="#D4A373" 
        />
        {showText && (
          <text 
            x="150" 
            y="155" 
            textAnchor="middle" 
            fill="white" 
            style={{ 
              fontFamily: 'Oswald, sans-serif', 
              fontSize: '28px', 
              fontWeight: '500', 
              letterSpacing: '0.3em',
              textTransform: 'uppercase'
            }}
          >
            CLOTH CAFE
          </text>
        )}
      </svg>
    </div>
  );
};

export default Logo;
