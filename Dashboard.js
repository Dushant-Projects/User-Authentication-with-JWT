import React from 'react';
import authService from '../services/authService';
import jwtDecode from 'jwt-decode';

export default function Dashboard({ user, onLogout }) {
  const token = authService.getToken();
  let expText = 'Unknown';

  try {
    const decoded = jwtDecode(token);
    if (decoded && decoded.exp) {
      const d = new Date(decoded.exp * 1000);
      expText = d.toLocaleString();
    }
  } catch (e) {}

  const displayedUser = user || authService.getUserFromToken(token);

  return (
    <div className="container dashboard-box">
      <h2>Dashboard</h2>

      {displayedUser ? (
        <>
          <div className="card">
            <p><strong>Name:</strong> {displayedUser.name}</p>
            <p><strong>Email:</strong> {displayedUser.email}</p>
            <p><strong>Token Expires:</strong> {expText}</p>
          </div>

          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </>
      ) : (
        <p>No user data found</p>
      )}
    </div>
  );
}
