import React, { useState } from 'react';

export default function MoodComponent({ name = 'Your Name' }) {
  const [mood, setMood] = useState('Happy 😃');

  function toggleMood() {
    setMood(prev => (prev.startsWith('Happy') ? 'Sad 😞' : 'Happy 😃'));
  }

  return (
    <div style={{
      maxWidth: 420,
      margin: '24px auto',
      padding: 20,
      borderRadius: 12,
      boxShadow: '0 6px 18px rgba(0,0,0,0.12)',
      textAlign: 'center',
      fontFamily: 'Inter, Roboto, system-ui, sans-serif'
    }}>
      <h2 style={{ margin: 0, fontSize: 22 }}>
        Hello, <span style={{ color: '#0b73ff' }}>{name}</span> 👋
      </h2>

      <p style={{ marginTop: 12, marginBottom: 20, fontSize: 18 }}>
        Current mood: <strong>{mood}</strong>
      </p>

      <button
        onClick={toggleMood}
        style={{
          cursor: 'pointer',
          padding: '10px 16px',
          borderRadius: 8,
          border: 'none',
          fontSize: 16,
          boxShadow: '0 4px 10px rgba(11,115,255,0.12)',
          background: 'linear-gradient(90deg,#0b73ff,#556bff)',
          color: 'white'
        }}
        aria-label="Toggle mood"
      >
        Toggle Mood
      </button>

      <p style={{ marginTop: 14, color: '#666', fontSize: 13 }}>
        (Click the button to switch between Happy 😃 and Sad 😞)
      </p>
    </div>
  );
}