import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

export default function Login() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email.includes('@') || !email.endsWith('.com')) {
      setError('Email must be valid (like example@gmail.com)');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    if (email === 'admin@shop.com') {
      localStorage.setItem('isAdmin', 'true');
    } else {
      localStorage.setItem('isAdmin', 'false');
    }
    localStorage.removeItem('guest');
    localStorage.setItem('user', JSON.stringify({ email }));
    navigate('/home');
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <img src="/logo1.png" alt="Shoppy Logo" className="big-logo" />
      </div>

      <div className="login-right">
        <div className="Login-box">
          <h1 style={{ color: 'white' }}>Log in</h1>
          <h2 style={{ color: '#c9861aff' }}>Welcome Back</h2>

          <TextField
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            label="Email Address"
            variant="outlined"
            fullWidth
            margin="normal"
          />

          <TextField
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            label="Password"
            type={showPassword ? 'password' : 'text'}
            variant="outlined"
            fullWidth
            margin="normal"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    style={{ color: 'white' }}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {error && <p style={{ color: 'red' }}>{error}</p>}

          <Button onClick={handleLogin} fullWidth className="login-btn">
            Log in
          </Button>

          <Button
            onClick={() => {
              localStorage.removeItem('user');
              localStorage.setItem('guest', 'true');
              navigate('/home');
            }}
            fullWidth
            variant="outlined"
            style={{
              marginTop: '10px',
              color: 'white',
              borderColor: '#c9861aff',
            }}
          >
            Continue as Guest
          </Button>

          <h5
            style={{ cursor: 'pointer', color: '#c9861aff' }}
            onClick={() => navigate('/ForgetPass')}
          >
            Forgot password?
          </h5>
          <button
            style={{
              cursor: 'pointer',
              color: 'white',
              borderRadius: '30px ',
              backgroundColor: '#c9861aff',
              textDecoration: 'none',
              padding: '10px',
              margin: '4px',
            }}
            onClick={() => navigate('/signup')}
          >
            Sign up
          </button>

          <div className="social-login">
            <img src="/img/faceImg.png" alt="Facebook Login" />
            <img src="/img/GoogleImg.png" alt="Google Login" />
          </div>
        </div>
      </div>
    </div>
  );
}
