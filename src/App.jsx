
import './App.css'
import { useState, useEffect, useRef } from 'react'
import { useAudioHandler } from './api/audioHandler'
import { SongResult } from './components/SongResult'


function App() {
  const { isRecording, isProcessing, startAudioRecording, stopAudioRecording, recognitionResult } = useAudioHandler()
  const [pulseAnimation, setPulseAnimation] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showSparkles, setShowSparkles] = useState(false)
  const [isThinking, setIsThinking] = useState(false)
  const videoRef = useRef(null)

  // Log recognition results
  useEffect(() => {
    if (recognitionResult) {
      console.log('Recognition result:', recognitionResult);
    }
  }, [recognitionResult]);

  // Handle video playback
  useEffect(() => {
    if (videoRef.current) {
      if (isThinking) {
        videoRef.current.play().catch(console.error)
      } else {
        videoRef.current.pause()
      }
    }
  }, [isThinking])
  
  // Vite-friendly URLs for assets
  const bgUrl = new URL('./assets/bg.png', import.meta.url)
  const genieUrl = new URL('./assets/genie.png', import.meta.url)
  const genieThinkUrl = new URL('./assets/genie_think.mp4', import.meta.url)
  
  useEffect(() => {
    const interval = setInterval(() => {
      setShowSparkles(prev => !prev)
    }, 3000)
    return () => clearInterval(interval)
  }, [])
  
  const handleMicClick = () => {
    console.log('Mic clicked, current recording state:', isRecording);
    setPulseAnimation(true)
    setTimeout(() => setPulseAnimation(false), 1000)
    
    if (!isRecording) {
      startAudioRecording()
      // Start thinking animation after a brief delay
      setTimeout(() => {
        setIsThinking(true)
      }, 1500)
    } else {
      stopAudioRecording()
      // Keep thinking state during processing
      setTimeout(() => {
        if (!isProcessing) setIsThinking(false)
      }, 500)
    }
  }
  
  return (
    <div
      className="app-root min-h-screen w-full flex flex-col bg-cover bg-center bg-no-repeat bg-fixed relative overflow-hidden"
      style={{ 
        backgroundImage: `url(${bgUrl})`,
        backgroundColor: '#1a0033'
      }}
    >
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-blue-900/30 to-pink-900/40 animate-pulse" 
           style={{ animationDuration: '8s' }}></div>
      
      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-60 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          ></div>
        ))}
      </div>
      
      {/* Header with glassmorphism effect */}
      <header className="relative z-20 flex flex-col sm:flex-row justify-between items-center p-4 sm:p-6 gap-4 sm:gap-0">
        <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg sm:text-xl">♪</span>
          </div>
          <span className="text-white font-bold text-lg sm:text-xl tracking-wide block">MusicGenie</span>
        </div>
        
        <nav className="flex flex-wrap justify-center gap-2 sm:gap-3 w-full sm:w-auto" role="navigation" aria-label="Main navigation">
          <button className="nav-item px-4 sm:px-5 py-2 rounded-full bg-white/10 backdrop-blur-md text-white text-sm sm:text-base font-medium hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/20 w-full sm:w-auto max-w-[200px]">
            nav1
          </button>
          <button className="nav-item px-4 sm:px-5 py-2 rounded-full bg-white/10 backdrop-blur-md text-white text-sm sm:text-base font-medium hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/20 w-full sm:w-auto max-w-[200px]">
            nav2
          </button>
        </nav>
      </header>
      
      {/* Main content area */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 md:px-8 relative z-10">
        {/* Animated title */}
        <div className="mb-4 flex items-center gap-2 sm:gap-3">
          {showSparkles && (
            <>
              <span className="text-2xl sm:text-3xl animate-bounce" style={{ animationDelay: '0.1s' }}>✨ </span>
              <span className="text-2xl sm:text-3xl animate-bounce" style={{ animationDelay: '0.2s' }}> 🎵 </span>
            </>
          )}
        </div>
        
        <h1 className="hero-title text-4xl md:text-6xl lg:text-7xl font-bold mb-4">
          <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300 text-transparent bg-clip-text drop-shadow-2xl">
            Search any Song
          </span>
          <br />
          <span className="text-white text-3xl md:text-5xl lg:text-6xl font-light">
            for free!
          </span>
        </h1>
        
        {/* Search bar */}
        <div className="mt-6 sm:mt-8 mb-6 sm:mb-8 w-full max-w-[90%] sm:max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Type a song name or hum a tune..."
            className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-full bg-white/20 backdrop-blur-md text-white text-sm sm:text-base placeholder-white/60 border border-white/30 focus:outline-none focus:border-white/50 focus:bg-white/25 transition-all duration-300"
          />
        </div>
        
        {/* Mic button with ripple effect */}
        <div className="relative">
          {isRecording && (
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 animate-ping"></div>
          )}
          
          <button 
            onClick={handleMicClick}
            className={`mic-button relative w-24 h-24 sm:w-32 sm:h-32 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${
              isRecording 
                ? 'bg-gradient-to-br from-red-500 to-pink-500 shadow-2xl scale-105' 
                : 'bg-gradient-to-br from-purple-500 to-blue-500 shadow-xl'
            } ${pulseAnimation ? 'animate-pulse' : ''}`}
            aria-label="Start voice search"
          >
            <div className="absolute inset-0 rounded-full bg-white/20 backdrop-blur-sm"></div>
            
            <svg 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg" 
              className={`mic-icon w-12 h-12 z-10 transition-all duration-300 ${
                isRecording ? 'text-white scale-110' : 'text-white/90'
              }`}
              aria-hidden
            >
              <path 
                d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3z" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                fill={isRecording ? 'currentColor' : 'none'}
              />
              <path 
                d="M19 11a7 7 0 0 1-14 0" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
              <path 
                d="M12 19v3" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>
            
            {/* Rotating ring around button when listening */}
            {isRecording && (
              <div className="absolute inset-0 rounded-full border-4 border-white/30 border-t-white animate-spin"></div>
            )}
          </button>
        </div>
        
                  <p className="mt-6 text-white/70 text-sm mb-4">
            {isRecording ? 'ðŸŽ¤ Listening... Sing or hum your tune!' : 'Click the mic to start searching'}
          </p>

          {/* Song recognition result */}
          {isProcessing ? (
            <div className="mt-4 flex items-center gap-2 text-white/70">
              <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              <span>Identifying song...</span>
            </div>
          ) : recognitionResult && (
            <SongResult result={recognitionResult} />
          )}
      </main>
      
      {/* Genie container with magical effects */}
      <aside 
        className="genie-container fixed right-4 sm:right-8 bottom-4 sm:bottom-8 md:right-12 md:bottom-auto md:top-1/2 md:-translate-y-1/2 group"
        aria-label="Music Genie Assistant"
      >
        <div className="relative">
          {/* Magical glow effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/30 to-blue-600/30 rounded-3xl blur-xl group-hover:from-purple-600/50 group-hover:to-blue-600/50 transition-all duration-500"></div>
          
          {/* Genie container */}
          <div className="relative w-40 h-52 sm:w-52 sm:h-64 rounded-2xl bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-md border border-white/20 overflow-hidden shadow-2xl group-hover:scale-105 transition-transform duration-300">
            {/* Sparkle decorations */}
            <div className="absolute top-2 left-2 text-yellow-300 animate-pulse">⭐ </div>
            <div className="absolute top-2 right-2 text-yellow-300 animate-pulse" style={{ animationDelay: '0.5s' }}>✨</div>
            <div className="absolute bottom-2 left-2 text-yellow-300 animate-pulse" style={{ animationDelay: '1s' }}>🌟</div>
            
            {/* Genie static image and thinking animation */}
            <div className="relative w-full h-full">
              {/* Static genie image */}
              <img 
                src={genieUrl} 
                alt="Musical Genie - Your song search assistant" 
                className={`absolute inset-0 w-full h-full object-contain p-4 transition-all duration-500 transform ${
                  isThinking ? 'opacity-0' : 'opacity-100'
                } ${isRecording ? 'scale-110' : 'scale-100'}`}
              />
              
              {/* Thinking animation video */}
              <video
                src={genieThinkUrl}
                className={`absolute inset-0 w-full h-full object-contain p-4 transition-all duration-500 transform ${
                  isThinking ? 'opacity-100' : 'opacity-0'
                } ${isRecording ? 'scale-110' : 'scale-100'}`}
                loop
                muted
                playsInline
                ref={videoRef}
              />
            </div>

            {isRecording && (
              <div className="speech-bubble absolute -top-12 sm:-top-16 left-1/2 -translate-x-1/2 px-3 sm:px-4 py-1.5 sm:py-2 bg-purple-900/90 text-white text-xs sm:text-sm rounded-lg backdrop-blur-sm whitespace-normal sm:whitespace-nowrap max-w-[200px] sm:max-w-none text-center">
                🎤 {isThinking ? "Hmm, let me think..." : "I'm listening... Sing or hum your tune!"}
              </div>
            )}

            
            {/* Hover tooltip */}
            <div className="absolute -top-10 sm:-top-12 left-1/2 -translate-x-1/2 px-2 sm:px-3 py-1 bg-purple-800/90 text-white text-[10px] sm:text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-normal sm:whitespace-nowrap backdrop-blur-sm max-w-[150px] sm:max-w-none text-center">
              Your Musical Genie ✨
            </div>
          </div>
        </div>
      </aside>
      
      {/* Footer with wave effect */}
      <div className="relative h-20 mt-auto">
        <svg 
          className="absolute bottom-0 w-full h-20 text-purple-900/30" 
          preserveAspectRatio="none" 
          viewBox="0 0 1440 100"
        >
          <path 
            fill="currentColor" 
            d="M0,40 C150,80 350,20 600,50 C850,80 1050,20 1250,50 C1350,65 1400,50 1440,60 L1440,100 L0,100 Z"
            className="animate-pulse"
            style={{ animationDuration: '10s' }}
          ></path>
        </svg>
      </div>
    </div>
  )
}

export default App