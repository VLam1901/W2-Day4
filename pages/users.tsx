import React from 'react';
import { api } from '../lib/api';
import { useRouter } from 'next/router';

export async function getServerSideProps(context: { req: any }) {
  try {
    const data = await api.getUsers();
    return {
      props: {
        users: data.users || [],
      },
    };
  } catch (e) {
    console.error('Error fetching users:', e);
    return {
      props: {
        users: [],
        error: 'Unable to load user list. Please check API server.',
      },
    };
  }
}

export default function UsersPage({ 
  users, 
  error 
}: { 
  users: Array<{ id: number; name: string; email: string; phone: string; address: string }>;
  error?: string;
}) {
  const router = useRouter();

  const handleUpdate = (userId: number) => {
    router.push(`/update-user?id=${userId}`);
  };

  const handleDelete = async (userId: number, userName: string) => {
    const confirmed = confirm(`Are you sure you want to delete user "${userName}"? This action cannot be undone.`);
    if (confirmed) {
      try {
        await api.deleteUser(userId);
        alert('User deleted successfully!');
        router.reload(); // Reload page to show updated list
      } catch (err: any) {
        alert(`Error deleting user: ${err.message}`);
      }
    }
  };
  if (error) {
    return (
      <main style={{ padding: '20px', textAlign: 'center' }}>
        <h1>User List</h1>
        <div style={{ 
          color: 'red', 
          background: '#ffe6e6', 
          padding: '16px', 
          borderRadius: '8px',
          margin: '20px 0'
        }}>
          {error}
        </div>
        <p>Please ensure API server is running on port 5000</p>
      </main>
    );
  }

  return (
    <main style={{ padding: '20px' }}>
      <h1>User List</h1>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {users.map((user) => (
            <li key={user.id} style={{ 
              marginBottom: '16px', 
              padding: '16px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              background: '#f9f9f9'
            }}>
              <div style={{ 
                background: '#0070f3', 
                color: 'white', 
                padding: '4px 8px', 
                borderRadius: '4px', 
                display: 'inline-block',
                marginBottom: '8px',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                ID: {user.id}
              </div><br />
              <strong>Name:</strong> {user.name}<br />
              <strong>Email:</strong> {user.email}<br />
              <strong>Phone:</strong> {user.phone}<br />
              <strong>Address:</strong> {user.address}
              
              <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => handleUpdate(user.id)}
                  style={{
                    padding: '6px 12px',
                    background: '#22c55e',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  Update
                </button>
                <button
                  onClick={() => handleDelete(user.id, user.name)}
                  style={{
                    padding: '6px 12px',
                    background: '#ef4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
