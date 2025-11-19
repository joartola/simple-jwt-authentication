import { useState, useEffect } from 'react';

function Dashboard({ user, token, onLogout }) {
  const [protectedData, setProtectedData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    // Fetch protected data
    const fetchProtectedData = async () => {
      try {
        const response = await fetch('/api/protected/dashboard', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error('Failed to fetch protected data');
        }

        const data = await response.json();
        setProtectedData(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchProtectedData();
  }, [token]);

  if (!user) {
    return null;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Welcome, {user.username}!</h2>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>

      <div className="user-info">
        <h3>Your Information</h3>
        <div className="info-row">
          <span className="info-label">User ID:</span>
          <span className="info-value">{user.id}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Username:</span>
          <span className="info-value">{user.username}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Email:</span>
          <span className="info-value">{user.email}</span>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      {protectedData && (
        <div className="protected-content">
          <h3>🔒 Protected Content</h3>
          <p>{protectedData.message}</p>
          <p><strong>Timestamp:</strong> {new Date(protectedData.timestamp).toLocaleString()}</p>
        </div>
      )}

      <div className="token-display">
        <h4>Your JWT Token (for educational purposes):</h4>
        <div className="token-box">
          {token}
        </div>
        <p style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
          This token is sent with each request to protected endpoints. 
          It contains your user information and expires in 1 hour.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
