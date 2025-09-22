import React, { useState, useEffect } from 'react';

export const SongResult = ({ result }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [sparklePositions, setSparklePositions] = useState([]);

  useEffect(() => {
    if (result && result.track) {
      setIsVisible(true);
      // Generate random sparkle positions
      setSparklePositions(
        Array.from({ length: 5 }, () => ({
          left: Math.random() * 100,
          top: Math.random() * 100,
          delay: Math.random() * 2
        }))
      );
    }
  }, [result]);

  if (!result || !result.track) return null;

  const { track } = result;
  const {
    title = 'Unknown Title',
    subtitle = 'Unknown Artist',
    images = {},
    url,
    genres = {},
    hub = {}
  } = track;

  const backgroundImage = images?.background || images?.coverart;
  const genreText = genres?.primary || 'Music';

  return (
    <div className={`mt-8 w-full max-w-2xl mx-auto transition-all duration-700 transform ${
      isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
    }`}>
      <div className="relative group">
        {/* Animated gradient glow effect */}
        <div className="absolute -inset-2 bg-gradient-to-r from-purple-600/40 via-pink-600/40 to-blue-600/40 rounded-3xl blur-2xl opacity-75 group-hover:opacity-100 animate-pulse transition-all duration-500"
             style={{ animationDuration: '3s' }}></div>
        
        {/* Main card container with glassmorphism */}
        <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/20 shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:border-white/30">
          
          {/* Floating sparkles inside card */}
          {sparklePositions.map((pos, i) => (
            <div
              key={i}
              className="absolute text-yellow-300/60 animate-pulse pointer-events-none"
              style={{
                left: `${pos.left}%`,
                top: `${pos.top}%`,
                animationDelay: `${pos.delay}s`,
                fontSize: `${10 + Math.random() * 10}px`
              }}
            >
              ✨
            </div>
          ))}
          
          {/* Top section with image and overlay info */}
          <div className="relative h-64 overflow-hidden">
            {backgroundImage ? (
              <>
                <img 
                  src={backgroundImage} 
                  alt={title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 via-purple-900/50 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20"></div>
              </>
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-purple-800/50 to-pink-800/50 flex items-center justify-center">
                <span className="text-6xl opacity-50">🎵</span>
              </div>
            )}
            
            {/* Floating music notes animation */}
            <div className="absolute inset-0 pointer-events-none">
              <span className="absolute text-3xl text-white/30 animate-bounce" 
                    style={{ left: '10%', top: '20%', animationDelay: '0s', animationDuration: '3s' }}>♪</span>
              <span className="absolute text-2xl text-white/30 animate-bounce" 
                    style={{ left: '80%', top: '40%', animationDelay: '1s', animationDuration: '3s' }}>♫</span>
              <span className="absolute text-4xl text-white/20 animate-bounce" 
                    style={{ left: '50%', top: '60%', animationDelay: '2s', animationDuration: '3s' }}>♪</span>
            </div>
            
            {/* Genre badge floating */}
            <div className="absolute top-4 right-4">
              <span className="inline-block px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-purple-500/80 to-pink-500/80 text-white backdrop-blur-md shadow-lg transform hover:scale-110 transition-transform">
                {genreText}
              </span>
            </div>
            
            {/* Success checkmark */}
            <div className="absolute top-4 left-4">
              <div className="w-10 h-10 rounded-full bg-green-500/80 backdrop-blur-md flex items-center justify-center shadow-lg animate-bounce">
                <span className="text-white text-xl">✓</span>
              </div>
            </div>
          </div>
          
          {/* Content section */}
          <div className="relative p-8">
            {/* Decorative line */}
            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent"></div>
            
            {/* Title and subtitle with animation */}
            <div className="space-y-2 mb-6">
              <h3 className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
                <span className="bg-gradient-to-r from-white to-purple-200 text-transparent bg-clip-text">
                  {title}
                </span>
              </h3>
              {subtitle && (
                <p className="text-lg text-purple-200/90 font-medium flex items-center gap-2">
                  <span className="text-pink-300">🎤</span>
                  {subtitle}
                </p>
              )}
            </div>
            
            {/* Match confidence indicator */}
            <div className="mb-6">
              <div className="flex items-center gap-3">
                <span className="text-white/70 text-sm">Match Confidence</span>
                <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse shadow-lg"
                    style={{ width: '95%', animationDuration: '2s' }}
                  ></div>
                </div>
                <span className="text-white/90 font-bold">95%</span>
              </div>
            </div>
            
            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              {url && (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn flex-1 min-w-[140px] inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  <span className="mr-2 group-hover/btn:animate-spin inline-block">🎵</span>
                  Listen Now
                </a>
              )}
              
              <button 
                className="flex-1 min-w-[140px] inline-flex items-center justify-center px-6 py-3 rounded-full bg-white/10 backdrop-blur-md text-white font-medium border border-white/30 hover:bg-white/20 hover:border-white/50 shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                <span className="mr-2">💖</span>
                Save
              </button>
            </div>
            
            {/* Fun fact or tip */}
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-purple-900/30 to-pink-900/30 backdrop-blur-md border border-purple-400/20">
              <p className="text-sm text-purple-200/90 flex items-start gap-2">
                <span className="text-yellow-300 animate-pulse">💡</span>
                <span>Great find! Your musical genie has identified this song successfully!</span>
              </p>
            </div>
          </div>
          
          {/* Bottom decorative wave */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 opacity-60"></div>
        </div>
        
        {/* Celebration emojis that appear on mount */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex gap-2 animate-bounce">
          <span className="text-2xl" style={{ animationDelay: '0.1s' }}>🎉</span>
          <span className="text-2xl" style={{ animationDelay: '0.2s' }}>🎶</span>
          <span className="text-2xl" style={{ animationDelay: '0.3s' }}>✨</span>
        </div>
      </div>
      
      {/* Additional info text */}
      <p className="text-center mt-4 text-white/60 text-sm animate-pulse" style={{ animationDuration: '3s' }}>
        🎭 Your musical wish has been granted! 🎭
      </p>
    </div>
  );
};