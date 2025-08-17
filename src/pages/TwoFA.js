// src/pages/TwoFA.js
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { setToken } from '../utils/auth';
import '../styles/TwoFA.css';
import twoFaImage from '../assets/2FA.png';

const icon2FA = 'https://cdn-icons-png.flaticon.com/512/6551/6551527.png';
const OTP_VALIDITY_SECONDS = 300;

const TwoFA = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  const [otp, setOtp] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(OTP_VALIDITY_SECONDS);
  const [resendDisabled, setResendDisabled] = useState(true);

  useEffect(() => {
    if (!email) {
      setMessage('Email not provided. Please go back and login again.');
      return;
    }

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setMessage('OTP expired. Redirecting...');
          setTimeout(() => navigate('/'), 3000);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [email, navigate]);

  useEffect(() => {
    setResendDisabled(secondsLeft > 30);
  }, [secondsLeft]);

  const formatTime = () => {
    const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const s = String(secondsLeft % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('https://api.multiplayers.in/api/admin/auth/verify-2fa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: otp }),
      });

      const data = await res.json();
      

      if (res.ok && data.token) {
        setToken(data.token);

        // 🔐 Save admin data from token if not in response
        try {
          const payload = JSON.parse(atob(data.token.split('.')[1]));
          if (payload?.admin) {
            localStorage.setItem('admin', JSON.stringify(payload.admin));
          } else {
            throw new Error('No admin info in token');
          }
        } catch (err) {
          console.error('Token decoding failed:', err);
        }

        navigate('/dashboard');
      } else {
        setMessage(data.message || 'Invalid OTP');
      }
    } catch (err) {
      setMessage(`OTP verification error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('https://api.multiplayers.in/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok && data.message) {
        setMessage('OTP resent successfully. Please check your email.');
        setSecondsLeft(OTP_VALIDITY_SECONDS);
      } else {
        setMessage(data.message || 'Failed to resend OTP.');
      }
    } catch (err) {
      setMessage(`Resend OTP error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="twofa-container">
      <div className="twofa-left">
        <img src={twoFaImage} alt="2FA Illustration" />
      </div>

      <div className="twofa-right">
        <div className="twofa-box">
          <img src={icon2FA} alt="2FA Icon" className="twofa-icon" />
          <h2>Two-Factor Verification</h2>
          <p>Enter the verification code sent to <strong>{email}</strong></p>
          <p className="timer">OTP Expires in: {formatTime()}</p>

          <form className="otp-form" onSubmit={handleSubmit}>
            <input
              type="text"
              maxLength="6"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
            <div className="button-group">
              <button type="submit" disabled={loading}>
                {loading ? 'Verifying...' : 'Submit'}
              </button>
              <button type="button" className="cancel-button" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>

          <button
            onClick={handleResendOtp}
            className="resend-button"
            disabled={resendDisabled || loading}
          >
            Resend OTP
          </button>

          {message && <p className="message">{message}</p>}
        </div>
      </div>
    </div>
  );
};

export default TwoFA;
