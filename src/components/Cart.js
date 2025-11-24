import {
  Box,
  Typography,
  Card,
  Button,
  IconButton,
  TextField,
} from '@mui/material';
import React from 'react';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

export default function Cart({ cart, setCart }) {
  if (!cart || cart.length === 0) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ color: 'black', mt: '10' }}>
          Your cart is empty
        </Typography>
      </Box>
    );
  }

  const handleRemove = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleBuy = (item) => {
    alert(`Thanks for buying ${item.title} `);
  };

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const getValidImage = (images) => {
    if (Array.isArray(images) && images.length > 0) {
      const valid = images.find(
        (img) => typeof img === 'string' && img.startsWith('http')
      );
      return valid || 'https://via.placeholder.com/200x150?text=No+Image';
    }
    return 'https://via.placeholder.com/200x150?text=No+Image';
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
        My Cart
      </Typography>

      {cart.map((item) => (
        <Card
          key={item.id}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            p: 2,
            mb: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <img
              src={getValidImage(item?.images)}
              alt={item?.title || 'No Title'}
              style={{ width: '80px', height: '80px', objectFit: 'contain' }}
            />

            <Box sx={{ ml: 2 }}>
              <Typography variant="subtitle1">{item.title}</Typography>
              <Typography variant="body1" color="green">
                ${item.price}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                <IconButton
                  onClick={() =>
                    handleQuantityChange(item.id, (item.quantity || 1) - 1)
                  }
                >
                  <RemoveIcon />
                </IconButton>

                <TextField
                  size="small"
                  type="number"
                  value={item.quantity || 1}
                  onChange={(e) =>
                    handleQuantityChange(item.id, parseInt(e.target.value) || 1)
                  }
                  sx={{
                    width: 60,
                    textAlign: 'center',
                    '& .MuiInputBase-input': {
                      color: 'black',
                      fontWeight: 'bold',
                      textAlign: 'center',
                    },
                  }}
                  inputProps={{ min: 1 }}
                />

                <IconButton
                  onClick={() =>
                    handleQuantityChange(item.id, (item.quantity || 1) + 1)
                  }
                >
                  <AddIcon />
                </IconButton>
              </Box>
            </Box>
          </Box>

          {/* Action Buttons */}
          <Box>
            <Button
              variant="outlined"
              color="error"
              sx={{ mr: 1 }}
              onClick={() => handleRemove(item.id)}
            >
              Remove
            </Button>
            <Button
              variant="contained"
              color="success"
              onClick={() => handleBuy(item)}
            >
              Buy Now
            </Button>
          </Box>
        </Card>
      ))}
    </Box>
  );
}
