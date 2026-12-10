import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUser = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('https://randomuser.me/api/');
      if (!response.ok) throw new Error("Failed to fetch user");
      
      const data = await response.json();
      setUser(data.results[0]); 
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // =========================================
  // UI RENDERING
  // =========================================
  return (
    <div className="app-container">
      <h1>Random User Generator</h1>

      {/* 1. LOADING STATE */}
      {loading && <p className="status-msg">Loading user data...</p>}

      {/* 2. ERROR STATE */}
      {error && <p className="status-msg error-msg">Error: {error}</p>}

      {/* 3. SUCCESS STATE (Show the user if we have one) */}
      {user && !loading && !error && (
        <div className="user-card">
          <img src={user.picture.large} alt="User Profile" className="user-img" />
          
          <h2>{user.name.first} {user.name.last}</h2>
          
          <p className="user-detail">📧 {user.email}</p>
          <p className="user-detail">📍 {user.location.city}, {user.location.country}</p>
        </div>
      )}

      {/* 4. THE BUTTON */}
      <button 
        className="fetch-btn" 
        onClick={fetchUser} 
        disabled={loading}
      >
        {loading ? 'Loading...' : 'Get New User'}
      </button>
    </div>
  );
}

export default App;