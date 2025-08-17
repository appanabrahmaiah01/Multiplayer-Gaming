import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../utils/api';
import '../styles/AdminLogin.css';
import authImage from '../assets/auth-login-illustration-light.png';

const AdminLogin = () => {
  const [email, setEmail] = useState('info@multiplayers.in');
  const [password, setPassword] = useState('Test@1234');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);

    if (res.message) {
      setMessage(res.message);
     navigate('/two-fa', { state: { email } });

    } else {
      setMessage(res.error || 'Login failed');
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-left">
        <img src={authImage} alt="Login Illustration" />
      </div>
      <div className="login-right">
        <div className="login-box">
          <h2>Multiplayers-Back Office</h2>
          <br />
          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Sending OTP...' : 'Login'}
            </button>
          </form>
          {message && <p className="message">{message}</p>}
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;