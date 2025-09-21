import Link from 'next/link';
import React from 'react';

export default function HomeButtons() {
  return (
    <div style={{ display: 'flex', gap: 24 }}>
      <Link href="/users" style={{
        padding: '16px 32px',
        background: '#0070f3',
        color: '#fff',
        borderRadius: 8,
        fontWeight: 600,
        fontSize: 18,
        textDecoration: 'none',
        boxShadow: '0 2px 8px #e0e7ef',
        transition: 'background 0.2s',
      }}>View User List</Link>
      <Link href="/add-user" style={{
        padding: '16px 32px',
        background: '#22c55e',
        color: '#fff',
        borderRadius: 8,
        fontWeight: 600,
        fontSize: 18,
        textDecoration: 'none',
        boxShadow: '0 2px 8px #e0e7ef',
        transition: 'background 0.2s',
      }}>Add User Information</Link>
    </div>
  );
}
