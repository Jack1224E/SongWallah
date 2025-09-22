import { useReactMediaRecorder } from 'react-media-recorder';
import { useState } from 'react';

const recognizeSongFromBlob = async (blob) => {
  try {
    // Create FormData and append the blob
    const formData = new FormData();
    formData.append('file', blob, 'audio.mp3');
    
    // Log API key for debugging
    console.log('Using API Key:', import.meta.env.VITE_RAPIDAPI_KEY);
    console.log('Content Type:', blob.type);
    
    // Send to Shazam API
    const response = await fetch('https://shazam-song-recognition-api.p.rapidapi.com/recognize/file', {
      method: 'POST',
      headers: {
        'X-RapidAPI-Key': import.meta.env.VITE_RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'shazam-song-recognition-api.p.rapidapi.com'
      },
      body: formData
    });
    
    // Log response details for debugging
    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));
    
    const responseText = await response.text();
    console.log('API Response:', {
      status: response.status,
      text: responseText,
      headers: Object.fromEntries(response.headers.entries())
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${responseText}`);
    }

    if (!responseText) {
      console.log('Empty response received');
      return null;
    }

    try {
      const parsedResult = JSON.parse(responseText);
      console.log('Parsed result:', parsedResult);
      return parsedResult;
    } catch (e) {
      console.error('JSON parse error:', {
        error: e,
        receivedText: responseText
      });
      throw new Error('Invalid JSON response from API');
    }
    
  } catch (error) {
    console.error('Recognition failed:', error);
    throw error;
  }
};

export const useAudioHandler = () => {
  const [recognitionResult, setRecognitionResult] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const { status, startRecording, stopRecording, mediaBlobUrl, clearBlobUrl } = useReactMediaRecorder({
    audio: true,
    video: false,
    echoCancellation: true,
    noiseSuppression: true,
    mediaRecorderOptions: {
      mimeType: 'audio/webm',
    },
    onStop: async (blobUrl, blob) => {
      try {
        setIsProcessing(true);
        const result = await recognizeSongFromBlob(blob);
        setRecognitionResult(result);
        console.log('Recognition result:', result);
      } catch (error) {
        console.error('Failed to recognize song:', error);
        setRecognitionResult(null);
      } finally {
        setIsProcessing(false);
        clearBlobUrl();
      }
    }
  });

  const isRecording = status === "recording";
  
  const startAudioRecording = () => {
    setRecognitionResult(null);
    startRecording();
  };

  const stopAudioRecording = () => {
    stopRecording();
  };

  return {
    isRecording,
    isProcessing,
    startAudioRecording,
    stopAudioRecording,
    recognitionResult,
    recordingBlob: mediaBlobUrl
  };
};