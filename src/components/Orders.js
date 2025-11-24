import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
} from '@mui/material';

export default function Orders({ orders = [] }) {
  return (
    <Box sx={{ p: 3, mt: 8 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
        My Orders
      </Typography>

      {orders.length === 0 ? (
        <Typography>No orders yet. Buy something!</Typography>
      ) : (
        <Grid container spacing={2}>
          {orders.map((order, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card>
                <CardMedia
                  component="img"
                  height="160"
                  image={order.images?.[0] || 'https://via.placeholder.com/200'}
                  alt={order.title}
                />
                <CardContent>
                  <Typography variant="h6">{order.title}</Typography>
                  <Typography color="green">${order.price}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
