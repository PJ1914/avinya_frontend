import React, { useState, useEffect } from 'react';
import { BookOpen, Zap, Brain, Sparkles } from 'lucide-react';

// Session storage key to track if animation has played
const ANIMATION_PLAYED_KEY = 'neuronet_hero_animation_played';

const Book3DScene = ({ isOpen = true, onAnimationComplete }) => {
  const [animationPhase, setAnimationPhase] = useState(0);
  const [hasAnimationPlayed, setHasAnimationPlayed] = useState(false);

  useEffect(() => {
    // Check if animation has already played in this session
    const animationPlayed = sessionStorage.getItem(ANIMATION_PLAYED_KEY);
    
    if (animationPlayed) {
      // If animation already played, show all phases immediately
      setAnimationPhase(4);
      setHasAnimationPlayed(true);
      if (onAnimationComplete) {
        onAnimationComplete();
      }
      return;
    }

    const sequence = async () => {
      // Mark that animation is starting
      sessionStorage.setItem(ANIMATION_PLAYED_KEY, 'true');
      setHasAnimationPlayed(true);
      
      // Phase 1: Show neural network
      setAnimationPhase(1);
      await delay(1500);
      
      // Phase 2: Show book and platform
      setAnimationPhase(2);
      await delay(1000);
      
      // Phase 3: Show brand text
      setAnimationPhase(3);
      await delay(1500);
      
      // Phase 4: Show particles
      setAnimationPhase(4);
      await delay(2000);
      
      // Animation complete
      if (onAnimationComplete) {
        onAnimationComplete();
      }
    };
    
    // Only run the sequence if animation hasn't played yet
    if (!animationPlayed) {
      sequence();
    }
  }, [onAnimationComplete]);

  return (
    <div className="relative w-full h-[60vh] overflow-hidden flex items-center justify-center bg-gradient-radial from-slate-900 via-slate-800 to-black">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/10 to-black"></div>
      
      {/* Neural Network Grid */}
      {animationPhase >= 1 && (
        <div className="absolute inset-0 z-10">
          {Array.from({ length: 30 }, (_, i) => (
            <div 
              key={i} 
              className={`absolute w-2 h-2 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50 ${
                hasAnimationPlayed ? '' : 'animate-fade-in-once'
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: hasAnimationPlayed ? '0s' : `${Math.random() * 1}s`,
                boxShadow: '0 0 10px #00ffff, 0 0 20px #00aacc, 0 0 30px #0088aa'
              }}
            ></div>
          ))}
        </div>
      )}
      
      {/* Central Book Element */}
      {animationPhase >= 2 && (
        <div className="relative z-20 flex flex-col items-center">
          {/* Holographic Platform */}
          <div className="relative mb-8">
            {/* Energy Rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className={`w-32 h-32 border-2 border-blue-400/40 rounded-full ${
                hasAnimationPlayed ? '' : 'animate-scale-in-once'
              }`} style={{animationDelay: hasAnimationPlayed ? '0s' : '0.5s'}}></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className={`w-24 h-24 border-2 border-cyan-400/60 rounded-full ${
                hasAnimationPlayed ? '' : 'animate-scale-in-once'
              }`} style={{animationDelay: hasAnimationPlayed ? '0s' : '0.7s'}}></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className={`w-16 h-16 border-2 border-blue-300/80 rounded-full ${
                hasAnimationPlayed ? '' : 'animate-scale-in-once'
              }`} style={{animationDelay: hasAnimationPlayed ? '0s' : '0.9s'}}></div>
            </div>
            
            {/* Book Icon */}
            <div className={`relative z-10 p-6 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-full backdrop-blur-sm border border-cyan-400/30 shadow-2xl ${
              hasAnimationPlayed ? '' : 'animate-float-once'
            }`}>
              <BookOpen 
                size={48} 
                className={`text-cyan-400 ${hasAnimationPlayed ? '' : 'animate-glow-once'}`}
                style={{
                  filter: 'drop-shadow(0 0 10px #00ffff) drop-shadow(0 0 20px #00aacc)'
                }}
              />
            </div>
          </div>
        </div>
      )}
      
      {/* Brand Text */}
      {animationPhase >= 3 && (
        <div className={`absolute z-30 text-center ${
          hasAnimationPlayed ? '' : 'animate-fade-in-once'
        }`} style={{animationDelay: hasAnimationPlayed ? '0s' : '1.5s'}}>
          <h1 className={`text-4xl md:text-5xl lg:text-6xl font-black text-cyan-400 mb-4 tracking-widest ${
            hasAnimationPlayed ? '' : 'animate-glow-once'
          }`} style={{animationDelay: hasAnimationPlayed ? '0s' : '2s'}}>
            <span style={{
              textShadow: '0 0 10px #00ffff, 0 0 20px #00aacc, 0 0 30px #0088aa',
              filter: 'drop-shadow(0 0 15px #00ffff)'
            }}>
              NEURONET
            </span>
          </h1>
        </div>
      )}
      
      {/* Floating Data Particles */}
      {animationPhase >= 4 && (
        <div className="absolute inset-0 z-10">
          {Array.from({ length: 20 }, (_, i) => (
            <div 
              key={i} 
              className={`absolute w-1 h-1 bg-green-400 rounded-sm shadow-sm shadow-green-400/50 ${
                hasAnimationPlayed ? '' : 'animate-fade-in-once'
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: hasAnimationPlayed ? '0s' : `${Math.random() * 2}s`
              }}
            ></div>
          ))}
        </div>
      )}
      
      {/* Data Streams */}
      {animationPhase >= 2 && (
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <div className={`relative w-72 h-72 ${
            hasAnimationPlayed ? '' : 'animate-scale-in-once'
          }`} style={{animationDelay: hasAnimationPlayed ? '0s' : '1s'}}>
            {Array.from({ length: 8 }, (_, i) => (
              <div 
                key={i} 
                className={`absolute w-0.5 h-24 bg-gradient-to-t from-transparent via-orange-400 to-transparent shadow-lg shadow-orange-400/30 ${
                  hasAnimationPlayed ? '' : 'animate-fade-in-once'
                }`}
                style={{
                  left: '50%',
                  top: '50%',
                  transformOrigin: '0 0',
                  transform: `translate(-50%, -50%) rotate(${i * 45}deg) translateY(-72px)`,
                  animationDelay: hasAnimationPlayed ? '0s' : `${1.2 + i * 0.1}s`
                }}
              ></div>
            ))}
          </div>
        </div>
      )}
      
      {/* Corner Tech Elements */}
      {animationPhase >= 1 && (
        <>
          <div className="absolute top-4 left-4 z-20">
            <Brain className={`w-6 h-6 text-cyan-400/60 ${
              hasAnimationPlayed ? '' : 'animate-fade-in-once'
            }`} style={{animationDelay: hasAnimationPlayed ? '0s' : '2s'}} />
          </div>
          <div className="absolute top-4 right-4 z-20">
            <Zap className={`w-6 h-6 text-yellow-400/60 ${
              hasAnimationPlayed ? '' : 'animate-fade-in-once'
            }`} style={{animationDelay: hasAnimationPlayed ? '0s' : '2.2s'}} />
          </div>
          <div className="absolute bottom-4 left-4 z-20">
            <Sparkles className={`w-6 h-6 text-purple-400/60 ${
              hasAnimationPlayed ? '' : 'animate-fade-in-once'
            }`} style={{animationDelay: hasAnimationPlayed ? '0s' : '2.4s'}} />
          </div>
          <div className="absolute bottom-4 right-4 z-20">
            <BookOpen className={`w-6 h-6 text-blue-400/60 ${
              hasAnimationPlayed ? '' : 'animate-fade-in-once'
            }`} style={{animationDelay: hasAnimationPlayed ? '0s' : '2.6s'}} />
          </div>
        </>
      )}
    </div>
  );
};

// Utility function
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export default Book3DScene;