import React from 'react';

const Login = () => {
  const loginUrl = 'http://localhost:5000/auth/google';
  return (
    <div>
      <p>Accedi con Gmail per riassumere le tue email</p>
      <a href={loginUrl}>
        <button>🔐 Login con Google</button>
      </a>
    </div>
  );
};

export default Login;