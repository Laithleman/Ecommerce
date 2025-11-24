import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Button,
  TextField,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

function AdminPanel({ customProducts, setCustomProducts }) {
  const navigate = useNavigate();
  const [openDialog, setOpenDialog] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: '',
    description: '',
    images: '',
  });

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin');
    if (isAdmin !== 'true') {
      alert('Access Denied! Only admins can access this page.');
      navigate('/home');
    }
  }, [navigate]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddProduct = () => {
    if (!formData.title || !formData.price) {
      alert('Please fill in at least Product Name and Price!');
      return;
    }

    const newProduct = {
      id: Date.now(),
      title: formData.title,
      price: parseFloat(formData.price),
      category: { name: formData.category || 'General' },
      description: formData.description || 'No description available',
      images: formData.images
        ? [formData.images]
        : ['https://via.placeholder.com/200x150?text=No+Image'],
      isCustom: true,
    };

    setCustomProducts([...customProducts, newProduct]);

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);

    setFormData({
      title: '',
      price: '',
      category: '',
      description: '',
      images: '',
    });

    // Close dialog
    setOpenDialog(false);
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setCustomProducts(customProducts.filter((p) => p.id !== productId));
    }
  };

  const getValidImage = (images) => {
    if (Array.isArray(images) && images.length > 0) {
      return images[0];
    }
    return 'https://via.placeholder.com/200x150?text=No+Image';
  };

  return (
    <Container maxWidth="xl" sx={{ marginTop: '100px', marginBottom: '50px' }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Admin Panel - Manage Products
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => setOpenDialog(true)}
          size="large"
        >
          Add New Product
        </Button>
      </Box>

      {/* Success Message */}
      {showSuccess && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Product added successfully! 🎉
        </Alert>
      )}

      {/* Stats */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" color="text.secondary">
          Total Custom Products: <strong>{customProducts.length}</strong>
        </Typography>
      </Box>

      {/* Products Grid */}
      {customProducts.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            No custom products yet. Click "Add New Product" to get started!
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {customProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 2,
                  boxShadow: 3,
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={getValidImage(product.images)}
                  alt={product.title}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography
                    variant="h6"
                    gutterBottom
                    sx={{ fontWeight: 'bold' }}
                    noWrap
                  >
                    {product.title}
                  </Typography>
                  <Typography variant="h6" color="success.main" gutterBottom>
                    ${product.price}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" noWrap>
                    Category: {product.category?.name || 'N/A'}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    ID: {product.id}
                  </Typography>
                </CardContent>
                <Box sx={{ p: 2 }}>
                  <Button
                    variant="contained"
                    color="error"
                    fullWidth
                    startIcon={<DeleteIcon />}
                    onClick={() => handleDeleteProduct(product.id)}
                  >
                    Delete
                  </Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Add Product Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Add New Product</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
            <TextField
              label="Product Name *"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              fullWidth
              required
            />
            <TextField
              label="Price *"
              name="price"
              type="number"
              value={formData.price}
              onChange={handleInputChange}
              fullWidth
              required
              inputProps={{ min: 0, step: 0.01 }}
            />
            <TextField
              label="Category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              fullWidth
              placeholder="e.g., Electronics, Clothing"
            />
            <TextField
              label="Image URL"
              name="images"
              value={formData.images}
              onChange={handleInputChange}
              fullWidth
              placeholder="https://example.com/image.jpg"
            />
            <TextField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              fullWidth
              multiline
              rows={4}
              placeholder="Product description..."
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenDialog(false)} color="inherit">
            Cancel
          </Button>
          <Button
            onClick={handleAddProduct}
            variant="contained"
            color="primary"
          >
            Add Product
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default AdminPanel;
