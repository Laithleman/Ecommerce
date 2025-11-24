import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

export default function ForgetPass() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleReset = () => {
    if (!email.includes('@') || !email.endsWith('.com')) {
      setMessage('Please enter a valid email (like example@gmail.com)');
      return;
    }

    setMessage('Password reset link has been sent to your email.');
    setTimeout(() => navigate('/'), 2000);
  };

  return (
    <div className="forgot-page">
      <div className="forgot-box">
        <h1 style={{ color: 'black' }}>Forgot Password</h1>
        <p style={{ color: '#c9861aff', margin: '10px' }}>
          Enter your email and we'll send you a reset link
        </p>

        <TextField
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          label="Email Address"
          variant="outlined"
          style={{ width: '30%', margin: '10px' }}
          fullWidth
          margin="normal"
          inputProps={{
            style: {
              color: 'black',
            },
          }}
        />

        {message && <p style={{ color: 'lightgreen' }}>{message}</p>}

        <Button onClick={handleReset} fullWidth className="login-btn">
          Send Reset Link
        </Button>

        <Button
          onClick={() => navigate('/')}
          fullWidth
          variant="outlined"
          style={{
            marginTop: '10px',
            color: '#c9861aff',
            borderColor: '#c9861aff',
          }}
        >
          Back to Login
        </Button>
      </div>
    </div>
  );
}
