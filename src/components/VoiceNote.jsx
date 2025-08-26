import React, { useState, useRef } from 'react';
import { Mic, Square, Play, Pause } from 'lucide-react';

const VoiceNote = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      const chunks = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        chunks.push(e.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        setAudioBlob(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const playAudio = () => {
    if (audioBlob) {
      const audioUrl = URL.createObjectURL(audioBlob);
      audioRef.current = new Audio(audioUrl);
      audioRef.current.play();
      setIsPlaying(true);
      
      audioRef.current.onended = () => {
        setIsPlaying(false);
      };
    }
  };

  const pauseAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="voice-note">
      <div className="voice-header">
        <h2>Voice Notes</h2>
        <p>Record and transcribe your voice messages</p>
      </div>

      <div className="recording-area">
        <div className={`recording-circle ${isRecording ? 'recording' : ''}`}>
          <button
            className="record-btn"
            onClick={isRecording ? stopRecording : startRecording}
          >
            {isRecording ? <Square size={32} /> : <Mic size={32} />}
          </button>
        </div>

        <div className="recording-status">
          {isRecording ? 'Recording...' : 'Click to record'}
        </div>

        {audioBlob && (
          <div className="audio-controls">
            <button
              className="play-btn"
              onClick={isPlaying ? pauseAudio : playAudio}
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              {isPlaying ? 'Pause' : 'Play Recording'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VoiceNote;