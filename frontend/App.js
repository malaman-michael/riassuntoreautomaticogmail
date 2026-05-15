import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import EmailSummarizer from './components/EmailSummarizer';
import api from './api';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Controlla lo stato di login al caricamento
    api.get('/auth/status')
      .then(res => {
        setLoggedIn(res.data.loggedIn);
        if (res.data.user) setUser(res.data.user);
      })
      .catch(err => console.error(err));
  }, []);

  const handleLogout = async () => {
    await api.get('/auth/logout');
    setLoggedIn(false);
    setUser(null);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>📬 Email Summarizer (GPT-3.5)</h1>
      {!loggedIn ? (
        <Login />
      ) : (
        <>
          <p>Ciao {user?.name} ({user?.email}) <button onClick={handleLogout}>Logout</button></p>
          <EmailSummarizer />
        </>
      )}
    </div>
  );
}

export default App;