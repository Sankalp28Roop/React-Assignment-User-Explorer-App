
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import UserList from './UserList';

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setUsers(response.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError(true);
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>User Explorer App</h1>
      <input
        type='text'
        placeholder='Search by name...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: '8px', marginBottom: '20px', width: '300px' }}
      />
      {loading && <p>Loading users...</p>}
      {error && <p>Failed to load users. Try again later.</p>}
      {!loading && !error && filteredUsers.length === 0 && <p>No users match your search.</p>}
      {!loading && !error && filteredUsers.length > 0 && <UserList users={filteredUsers} />}
    </div>
  );
};

export default App;
