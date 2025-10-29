import React, { useEffect, useState } from 'react';

const CinematicSplashScreen = ({ onComplete }) => {
  const [animationStage, setAnimationStage] = useState('initial'); // 'initial', 'slide-in', 'glow', 'pulse', 'exit'

  useEffect(() => {
    // Cinematic timeline (5 seconds total)
    const timeline = {
      slideIn: 1200,   // Logo slides in from bottom
      glow: 2000,      // Logo starts glowing
      pulse: 1000,     // Gentle pulsing
      exit: 800,       // Fade out
    };

    const slideInTimer = setTimeout(() => {
      setAnimationStage('slide-in');
    }, 100);

    const glowTimer = setTimeout(() => {
      setAnimationStage('glow');
    }, timeline.slideIn);

    const pulseTimer = setTimeout(() => {
      setAnimationStage('pulse');
    }, timeline.slideIn + timeline.glow);

    const exitTimer = setTimeout(() => {
      setAnimationStage('exit');
    }, timeline.slideIn + timeline.glow + timeline.pulse);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 5000);

    return () => {
      clearTimeout(slideInTimer);
      clearTimeout(glowTimer);
      clearTimeout(pulseTimer);
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const getAnimationClass = () => {
    switch (animationStage) {
      case 'initial':
        return 'translate-y-20 opacity-0 scale-90';
      case 'slide-in':
        return 'translate-y-0 opacity-100 scale-100';
      case 'glow':
        return 'translate-y-0 opacity-100 scale-105 drop-shadow-glow animate-glow-slow';
      case 'pulse':
        return 'translate-y-0 opacity-100 scale-100 animate-pulse-very-slow';
      case 'exit':
        return 'translate-y-0 opacity-0 scale-110 blur-sm';
      default:
        return 'translate-y-0 opacity-100 scale-100';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
      <div className={`transition-all duration-1000 ease-out transform ${getAnimationClass()}`}>
        <div className="flex items-center justify-center space-x-6">
          {/* Streamr Logo Icon */}
          <div className="text-red-500">
            <svg
              width="90"
              height="90"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M7 4v16l13-8L7 4z"></path>
              <path d="M3 8v8"></path>
            </svg>
          </div>
          
          {/* Streamr Text */}
          <h1 className="text-7xl font-bold text-white tracking-wider">
            Streamr
          </h1>
        </div>
      </div>
    </div>
  );
};

export default CinematicSplashScreen;