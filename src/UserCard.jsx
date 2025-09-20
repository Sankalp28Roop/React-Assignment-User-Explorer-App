
import React from 'react';

const UserCard = ({ user }) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '10px',
      padding: '15px',
      width: '250px',
      boxShadow: '2px 2px 12px rgba(0,0,0,0.1)'
    }}>
      <h3>{user.name}</h3>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Company:</strong> {user.company.name}</p>
    </div>
  );
};

export default UserCard;
