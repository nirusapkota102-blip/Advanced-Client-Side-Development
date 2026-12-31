import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (event: { preventDefault: () => void }) => {
    event.preventDefault();

    if (login(username.trim(), password)) {
      navigate(location.state?.from ?? '/classes', { replace: true });
    } else {
      setError('Incorrect username or password.');
    }
  };

  return (
    <>
      <h1>Login</h1>
      <p>Demo account: username <strong>admin</strong>, password <strong>fitness123</strong></p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label>
        <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} />

        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={!username.trim() || !password}>Log in</button>
      </form>
    </>
  );
}

export default LoginPage;
