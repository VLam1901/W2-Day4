import HomeButtons from '../components/HomeButtons';
import React from 'react';

export default function HomePage() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', background: '#f5f7fa' }}>
      <h1 style={{ fontSize: 36, fontWeight: 700, marginBottom: 32, color: '#0070f3', letterSpacing: 1 }}>Home</h1>
      <HomeButtons />
    </main>
  );
}
  