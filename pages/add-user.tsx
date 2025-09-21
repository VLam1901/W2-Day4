import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { api } from '../lib/api';

export default function AddUserPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Kiểm tra dữ liệu
    if (!form.name || !form.email || !form.phone || !form.address) {
      setError('Please fill in all required information.');
      setLoading(false);
      return;
    }

    try {
      await api.addUser(form);
      alert('Information submitted successfully!');
      setForm({ name: '', email: '', phone: '', address: '' });
      // Redirect to users list page on success
      router.push('/users');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred while submitting data!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 32 }}>
      <h1 style={{ marginBottom: 24 }}>Add User Information</h1>
      <form onSubmit={handleSubmit} style={{ maxWidth: 400, width: '100%', background: '#f9f9f9', padding: 24, borderRadius: 8, boxShadow: '0 2px 8px #eee' }}>
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="name" style={{ fontWeight: 500 }}>Name:</label><br />
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Enter user name"
            style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="email" style={{ fontWeight: 500 }}>Email:</label><br />
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="Enter email"
            style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="phone" style={{ fontWeight: 500 }}>Phone:</label><br />
          <input
            id="phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            placeholder="Enter phone number"
            style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="address" style={{ fontWeight: 500 }}>Address:</label><br />
          <input
            id="address"
            name="address"
            value={form.address}
            onChange={handleChange}
            required
            placeholder="Enter address"
            style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
          />
        </div>
        {error && <div style={{ color: 'red', marginBottom: 16 }}>{error}</div>}
        <button 
          type="submit" 
          disabled={loading}
          style={{ 
            width: '100%', 
            padding: 10, 
            background: loading ? '#ccc' : '#0070f3', 
            color: '#fff', 
            border: 'none', 
            borderRadius: 4, 
            fontWeight: 600, 
            fontSize: 16,
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </main>
  );
}
