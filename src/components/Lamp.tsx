"use client";

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Power } from 'lucide-react';

interface LampProps {
  isOn: boolean;
  onToggle: () => void;
}

export const Lamp: React.FC<LampProps> = ({ isOn, onToggle }) => {
  const [flickering, setFlickering] = useState(false);

  useEffect(() => {
    if (isOn) {
      setFlickering(true);
      const timer = setTimeout(() => setFlickering(false), 800);
      return () => clearTimeout(timer);
    }
  }, [isOn]);

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div 
        onClick={onToggle}
        className={cn(
          "group relative cursor-pointer transition-all duration-1000 transform active:scale-95",
          isOn ? "drop-shadow-[0_0_100px_rgba(59,130,246,0.3)]" : "opacity-30 grayscale blur-[1px]"
        )}
      >
        <svg
          width="360"
          height="450"
          viewBox="0 0 360 450"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={cn(
            "relative z-10 transition-all duration-700",
            flickering && "animate-flicker"
          )}
        >
          {/* Base Platform */}
          <g className="transition-all duration-1000">
            <rect x="60" y="420" width="240" height="4" rx="2" fill={isOn ? "#3B82F6" : "#1E293B"} />
            <path d="M100 420L120 380H240L260 420H100Z" fill={isOn ? "#2563EB" : "#0F172A"} className="transition-all duration-700" />
            <circle cx="180" cy="380" r="10" fill={isOn ? "#60A5FA" : "#334155"} className="transition-all duration-700" />
          </g>
          
          {/* Futuristic Stem - Separated from head for floating animation */}
          <rect x="178" y="150" width="4" height="230" fill={isOn ? "#3B82F6" : "#1E293B"} className="transition-all duration-1000" />

          {/* Floating Light Head */}
          <g className={cn(
            "transition-all duration-1000",
            isOn && "animate-float"
          )}>
            <g transform="translate(130, 60)">
              {/* Outer Shell */}
              <rect width="100" height="80" rx="16" stroke={isOn ? "#3B82F6" : "#1E293B"} strokeWidth="3" fill={isOn ? "rgba(59, 130, 246, 0.05)" : "transparent"} className="transition-all duration-1000" />
              
              {/* Internal Glow Element */}
              <rect x="15" y="15" width="70" height="50" rx="8" 
                fill={isOn ? "#60A5FA" : "#0F172A"} 
                className={cn(
                  "transition-all duration-1000",
                  isOn && "shadow-[0_0_60px_#60A5FA] animate-pulse-glow"
                )} 
              />
              
              {/* Decorative Detail */}
              <circle cx="50" cy="40" r="4" fill={isOn ? "#93C5FD" : "#1E293B"} className="opacity-50" />
              
              {/* Vents */}
              <line x1="30" y1="10" x2="70" y1="10" stroke={isOn ? "#3B82F6" : "#1E293B"} strokeWidth="1.5" />
              <line x1="30" y1="70" x2="70" y1="70" stroke={isOn ? "#3B82F6" : "#1E293B"} strokeWidth="1.5" />
            </g>
          </g>

          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
        </svg>

        {/* Volumetric Beam - Enhanced */}
        <div 
          className={cn(
            "absolute top-[80px] left-1/2 -translate-x-1/2 w-[900px] h-[700px] transition-all duration-1000 pointer-events-none",
            isOn ? "opacity-100 scale-100" : "opacity-0 scale-90",
            flickering && "animate-flicker",
            isOn && "animate-pulse-glow"
          )}
          style={{
            background: 'conic-gradient(from 180deg at 50% 0%, transparent 155deg, rgba(59, 130, 246, 0.12) 180deg, transparent 205deg)',
            filter: 'blur(30px)'
          }}
        />

        {/* Floating Particles (CSS only) */}
        {isOn && (
           <div className="absolute inset-0 pointer-events-none overflow-visible">
              {[...Array(6)].map((_, i) => (
                <div 
                  key={i}
                  className="absolute w-1 h-1 bg-primary rounded-full animate-pulse"
                  style={{
                    left: `${20 + Math.random() * 60}%`,
                    top: `${30 + Math.random() * 40}%`,
                    animationDelay: `${i * 0.5}s`,
                    opacity: 0.4
                  }}
                />
              ))}
           </div>
        )}

        {/* Control Button Overlay */}
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <div className={cn(
            "w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-500",
            isOn 
              ? "bg-primary/20 border-primary text-primary shadow-[0_0_30px_rgba(59,130,246,0.5)]" 
              : "bg-black border-white/10 text-white/20"
          )}>
            <Power className={cn("w-6 h-6", isOn && "animate-pulse")} />
          </div>
          <span className="text-[10px] font-mono font-bold tracking-[0.5em] uppercase text-primary/40 animate-pulse">
            {isOn ? "Active" : "Standby"}
          </span>
        </div>
      </div>
    </div>
  );
};
