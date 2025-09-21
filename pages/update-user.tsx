import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { api } from '../lib/api';

export default function UpdateUserPage() {
  const router = useRouter();
  const { id } = router.query;
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  // Load user data when component mounts
  useEffect(() => {
    const loadUserData = async () => {
      if (!id) return;
      
      try {
        const userData = await api.getUser(Number(id));
        setForm({
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          address: userData.address,
        });
      } catch (err: any) {
        setError(`Error loading user data: ${err.message}`);
      } finally {
        setInitialLoading(false);
      }
    };

    loadUserData();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (!form.name || !form.email || !form.phone || !form.address) {
      setError('Please fill in all required information.');
      setLoading(false);
      return;
    }

    try {
      await api.updateUser(Number(id), form);
      alert('User updated successfully!');
      router.push('/users');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred while updating user!');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.push('/users');
  };

  if (initialLoading) {
    return (
      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 32 }}>
        <h1 style={{ marginBottom: 24 }}>Update User Information</h1>
        <div style={{ padding: '20px' }}>Loading user data...</div>
      </main>
    );
  }

  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 32 }}>
      <h1 style={{ marginBottom: 24 }}>Update User Information</h1>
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
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            type="submit" 
            disabled={loading}
            style={{ 
              flex: 1,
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
            {loading ? 'Updating...' : 'Update'}
          </button>
          <button 
            type="button"
            onClick={handleCancel}
            style={{ 
              flex: 1,
              padding: 10, 
              background: '#6b7280', 
              color: '#fff', 
              border: 'none', 
              borderRadius: 4, 
              fontWeight: 600, 
              fontSize: 16,
              cursor: 'pointer'
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </main>
  );
}
