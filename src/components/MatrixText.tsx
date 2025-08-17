import React, { useState, useEffect, useMemo } from 'react';

export const MatrixText: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [isComplete, setIsComplete] = useState(false);
  const [glitchActive, setGlitchActive] = useState(false);
  const [hackGlitch, setHackGlitch] = useState(false);
  const [scanlinePosition, setScanlinePosition] = useState(0);
  const targetText = 'MATRIX';

  // Caractères de glitch pour l'effet hack
  const glitchChars = useMemo(() => ['█', '▓', '▒', '░', '▄', '▀', '■', '□', '▪', '▫'], []);
  const [glitchText, setGlitchText] = useState('');

  useEffect(() => {
    let currentIndex = 0;
    
    const typingInterval = setInterval(() => {
      if (currentIndex <= targetText.length) {
        setDisplayText(targetText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setIsComplete(true);
        
        // Effets de glitch périodiques sophistiqués
        const startGlitchCycle = () => {
          // Glitch subtil toutes les 3-5 secondes
          setTimeout(() => {
            setGlitchActive(true);
            setTimeout(() => setGlitchActive(false), 150);
            startGlitchCycle();
          }, 3000 + Math.random() * 2000);
          
          // Hack glitch plus intense toutes les 8-12 secondes
          setTimeout(() => {
            setHackGlitch(true);
            // Génération de texte glitché
            const glitched = targetText.split('').map(char => 
              Math.random() < 0.3 ? glitchChars[Math.floor(Math.random() * glitchChars.length)] : char
            ).join('');
            setGlitchText(glitched);
            
            setTimeout(() => {
              setHackGlitch(false);
              setGlitchText('');
            }, 300);
            
            startGlitchCycle();
          }, 8000 + Math.random() * 4000);
        };
        
        startGlitchCycle();
      }
    }, 120);

    // Animation du curseur plus fluide
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 600);

    // Animation de la ligne de scan
    const scanlineInterval = setInterval(() => {
      setScanlinePosition(prev => (prev + 1) % 100);
    }, 50);

    return () => {
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
      clearInterval(scanlineInterval);
    };
  }, [glitchChars, targetText]);

  return (
    <div className="absolute top-8 left-8 select-none z-20">
      <div className="relative will-change-transform">
        {/* Ligne de scan animée */}
        {isComplete && (
          <div 
            className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-green-400/60 to-transparent
                       blur-sm pointer-events-none transition-all duration-75 ease-linear"
            style={{
              top: `${scanlinePosition}%`,
              opacity: Math.sin(scanlinePosition * 0.1) * 0.5 + 0.5
            }}
          />
        )}

        {/* Effet de distorsion de fond */}
        {hackGlitch && (
          <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 via-transparent to-green-400/10
                         animate-pulse blur-sm pointer-events-none" />
        )}

        {/* Texte principal avec effets fluides */}
        <div className="relative z-10">
          {/* Ombre portée dynamique */}
          <h1 className="absolute top-0 left-0 text-4xl md:text-5xl 
                         font-bold font-mono text-green-400/15 blur-sm
                         tracking-[0.15em] transform scale-105 will-change-transform">
            {hackGlitch ? glitchText : displayText}
          </h1>
          
          {/* Texte principal avec transitions fluides */}
          <h1 className={`relative text-4xl md:text-5xl 
                         font-bold font-mono text-white
                         tracking-[0.15em] transform transition-all duration-200 ease-out
                         will-change-transform
                         ${isComplete ? 'matrix-glow-smooth' : ''}
                         ${glitchActive ? 'matrix-glitch-smooth' : ''}
                         ${hackGlitch ? 'matrix-hack-glitch' : ''}`}>
            {(hackGlitch ? glitchText : displayText).split('').map((char, index) => (
              <span
                key={index}
                className="inline-block transition-all duration-100 ease-out will-change-transform"
                style={{
                  filter: 'drop-shadow(0 0 6px rgba(0,255,65,0.4))',
                  transform: hackGlitch && Math.random() < 0.3 
                    ? `translateY(${(Math.random() - 0.5) * 4}px) skewX(${(Math.random() - 0.5) * 10}deg)` 
                    : 'none',
                  animationDelay: `${index * 50}ms`
                }}
              >
                {char}
              </span>
            ))}
            
            {/* Curseur stylé et fluide */}
            <span className={`inline-block ml-1 transition-all duration-300 ease-in-out
                             ${showCursor ? 'opacity-100 scale-100' : 'opacity-30 scale-75'} 
                             text-green-400 will-change-transform`}
                  style={{
                    filter: 'drop-shadow(0 0 8px rgba(0,255,65,0.8))',
                    textShadow: '0 0 10px #00FF41, 0 0 20px #00FF41'
                  }}>
              ▊
            </span>
          </h1>

          {/* Highlight métallique fluide */}
          <div className="absolute -top-1 left-0 w-full h-px 
                          bg-gradient-to-r from-transparent via-white/20 to-transparent
                          blur-sm opacity-40 transition-opacity duration-500" />
          
          {/* Reflets latéraux */}
          {isComplete && (
            <>
              <div className="absolute top-0 -left-2 w-1 h-full 
                              bg-gradient-to-b from-green-400/30 via-transparent to-green-400/30
                              blur-sm animate-pulse-elegant" />
              <div className="absolute top-0 -right-2 w-1 h-full 
                              bg-gradient-to-b from-green-400/30 via-transparent to-green-400/30
                              blur-sm animate-pulse-elegant" 
                   style={{ animationDelay: '1s' }} />
            </>
          )}
        </div>
        
        {/* Aura subtile et fluide */}
        {isComplete && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
                         w-40 h-20 
                         bg-gradient-radial from-green-400/8 via-green-400/3 to-transparent
                         blur-2xl pointer-events-none animate-pulse-smooth will-change-transform" />
        )}

        {/* Particules d'énergie minimalistes */}
        {isComplete && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-green-400/60 rounded-full blur-sm
                           animate-float-minimal will-change-transform"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 60}%`,
                  animationDelay: `${i * 0.8}s`,
                  animationDuration: `${3 + Math.random() * 2}s`
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};