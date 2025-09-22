import React from 'react';
import { useReactMediaRecorder } from 'react-media-recorder';

const TestRecorder = () => {
  const {
    status,
    startRecording,
    stopRecording,
    mediaBlobUrl
  } = useReactMediaRecorder({ 
    audio: true,
    video: false,
    echoCancellation: true,
    noiseSuppression: true
  });

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold">Audio Recorder Test</h1>
      
      <div className="flex flex-col items-center gap-4">
        <div className={`p-8 rounded-full ${status === "recording" ? 'bg-red-500' : 'bg-blue-500'} transition-colors`}>
          <button
            onClick={status === "recording" ? stopRecording : startRecording}
            className="w-16 h-16 flex items-center justify-center rounded-full bg-transparent border-2 border-white/20 hover:border-white/40 transition-all"
            aria-label={status === "recording" ? "Stop recording" : "Start recording"}
          >
            {status === "recording" ? (
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <rect x="6" y="6" width="12" height="12" />
              </svg>
            ) : (
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="6" />
              </svg>
            )}
          </button>
        </div>
        
        <p className="text-xl">
          {status === "recording" ? '🎤 Recording...' : 'Click to start recording'}
        </p>
      </div>

      {mediaBlobUrl && (
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-2xl">Preview Recording:</h2>
          <audio src={mediaBlobUrl} controls className="w-80" />
        </div>
      )}

      <div className="text-sm text-white/60">
        Status: {status}
      </div>
    </div>
  );
};

export default TestRecorder;
