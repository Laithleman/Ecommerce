import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = () => {
    if (!email.includes('@') || !email.endsWith('.com')) {
      setError('Please enter a valid email (like example@gmail.com)');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    localStorage.setItem('user', JSON.stringify({ email }));
    setError('');
    navigate('/home');
  };

  return (
    <div className="signup-page">
      <div className="signup-box">
        <h1 style={{ color: 'black' }}>Sign Up</h1>
        <p style={{ color: '#c9861aff' }}>Create a new account</p>

        <TextField
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          label="Email Address"
          style={{ width: '30%' }}
          variant="outlined"
          margin="normal"
          inputProps={{
            style: {
              color: 'black',
            },
          }}
        />
        <br />

        <TextField
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          label="Password"
          type="password"
          variant="outlined"
          style={{ width: '30%' }}
          margin="normal"
          inputProps={{
            style: {
              color: 'black',
            },
          }}
        />
        <br />
        <TextField
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          label="Confirm Password"
          type="password"
          variant="outlined"
          style={{ width: '30%' }}
          margin="normal"
          inputProps={{
            style: {
              color: 'black',
            },
          }}
        />

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <Button onClick={handleSignup} fullWidth className="login-btn">
          Sign Up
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
