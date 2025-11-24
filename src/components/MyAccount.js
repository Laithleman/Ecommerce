import React from 'react';
import { Box, Typography, Button, Avatar, Stack } from '@mui/material';

export default function MyAccount() {
  const storedUser = JSON.parse(localStorage.getItem('user'));

  const user = storedUser || { name: 'Guest', email: 'guest@example.com' };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.setItem('guest', 'true');
    alert('You have been logged out!');
    window.location.href = '/';
  };

  return (
    <Box sx={{ p: 3, mt: 8 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
        My Account
      </Typography>

      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
        <Avatar sx={{ bgcolor: 'orange', width: 60, height: 60 }}>
          {user.name ? user.name[0] : user.email[0]}
        </Avatar>
        <Box>
          <Typography variant="h6">{user.name || 'No Name'}</Typography>
          <Typography color="textSecondary">{user.email}</Typography>
        </Box>
      </Stack>

      <Button variant="contained" color="error" onClick={handleLogout}>
        Logout
      </Button>
    </Box>
  );
}
