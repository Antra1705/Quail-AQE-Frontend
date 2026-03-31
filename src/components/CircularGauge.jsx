import React, { useEffect, useState } from 'react';

export default function CircularGauge({ value, label, type = 'confidence' }) {
  const size = 120;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  
  // Start with 0 progress for animation
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    // Trigger animation shortly after mount
    const timer = setTimeout(() => {
      setCurrentValue(value);
    }, 100);
    return () => clearTimeout(timer);
  }, [value]);

  const strokeDashoffset = circumference - (currentValue / 100) * circumference;
  const isConfidence = type === 'confidence';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id={`${type}-gradient`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4C6FFF" />
            <stop offset="100%" stopColor="#6A3FD4" />
          </linearGradient>
        </defs>
        
        {/* Background Arc */}
        <circle 
          cx={size/2} 
          cy={size/2} 
          r={radius} 
          fill="rgba(0,0,0,0.4)" 
          stroke="#1A1D2E" 
          strokeWidth={strokeWidth} 
        />
        
        {/* Progress Arc */}
        <circle 
          cx={size/2} 
          cy={size/2} 
          r={radius} 
          fill="none" 
          stroke={isConfidence ? `url(#${type}-gradient)` : "#555577"} 
          strokeWidth={strokeWidth} 
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          transform={`rotate(-90 ${size/2} ${size/2})`}
          style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.16, 1, 0.3, 1)' }}
        />
        
        {/* Inner Text */}
        <text 
          x="50%" 
          y="50%" 
          textAnchor="middle" 
          dominantBaseline="central"
          fill="white" 
          fontFamily="Unbounded, sans-serif"
          fontWeight={isConfidence ? 700 : 400}
          fontSize={isConfidence ? 22 : 18} 
        >
          {Number(value).toFixed(1)}%
        </text>
      </svg>
      <span style={{ fontFamily: 'Unbounded, sans-serif', color: 'white', fontSize: '14px', fontWeight: 400 }}>{label}</span>
    </div>
  );
}
