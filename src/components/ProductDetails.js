import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Rating,
  Box,
  CardMedia,
  IconButton,
  TextField,
  Chip,
  Divider,
  CircularProgress,
  Breadcrumbs,
  Link,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

function ProductDetails({ handleBuy, handleAddToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetch(`https://api.escuelajs.co/api/v1/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching product:', err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '50vh',
          marginTop: '100px',
        }}
      >
        <CircularProgress color="primary" size={60} />
      </Box>
    );
  }

  if (!product) {
    return (
      <Container sx={{ marginTop: '100px', textAlign: 'center' }}>
        <Typography variant="h5" color="error">
          Product not found
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate('/home')}
          sx={{ mt: 2 }}
        >
          Back to Products
        </Button>
      </Container>
    );
  }

  const getValidImages = (images) => {
    if (Array.isArray(images) && images.length > 0) {
      const validImages = images.filter(
        (img) =>
          typeof img === 'string' &&
          img.startsWith('http') &&
          !img.includes('broken') &&
          !img.includes('undefined')
      );
      return validImages.length > 0
        ? validImages
        : ['https://via.placeholder.com/400x300?text=No+Image'];
    }
    return ['https://via.placeholder.com/400x300?text=No+Image'];
  };

  const validImages = getValidImages(product.images);
  const rating = ((product.id ?? 0) % 5) + 1;

  const handleQuantityChange = (value) => {
    setQuantity(Math.max(1, value));
  };

  const handleAddToCartClick = () => {
    handleAddToCart({
      ...product,
      quantity: quantity,
    });
  };

  const handleBuyClick = () => {
    handleBuy({
      ...product,
      quantity: quantity,
    });
  };

  return (
    <Container maxWidth="lg" sx={{ marginTop: '100px', marginBottom: '50px' }}>
      <Breadcrumbs
        separator={<NavigateNextIcon fontSize="small" />}
        sx={{ mb: 3 }}
      >
        <Link
          underline="hover"
          color="inherit"
          onClick={() => navigate('/home')}
          sx={{ cursor: 'pointer' }}
        >
          Home
        </Link>
        <Link
          underline="hover"
          color="inherit"
          onClick={() => navigate('/home')}
          sx={{ cursor: 'pointer' }}
        >
          Products
        </Link>
        <Typography color="text.primary">{product.title}</Typography>
      </Breadcrumbs>

      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/home')}
        sx={{ mb: 3 }}
        variant="outlined"
      >
        Back to Products
      </Button>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
            <CardMedia
              component="img"
              image={validImages[selectedImage]}
              alt={product.title}
              sx={{
                height: 400,
                objectFit: 'cover',
                borderRadius: '8px 8px 0 0',
              }}
            />

            {/* Image Thumbnails */}
            {validImages.length > 1 && (
              <Box sx={{ p: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {validImages.map((image, index) => (
                  <Box
                    key={index}
                    component="img"
                    src={image}
                    alt={`${product.title} ${index + 1}`}
                    onClick={() => setSelectedImage(index)}
                    sx={{
                      width: 60,
                      height: 60,
                      objectFit: 'cover',
                      borderRadius: 1,
                      cursor: 'pointer',
                      border: selectedImage === index ? 2 : 1,
                      borderColor:
                        selectedImage === index ? 'primary.main' : 'grey.300',
                      transition: 'all 0.2s',
                      '&:hover': {
                        transform: 'scale(1.05)',
                      },
                    }}
                  />
                ))}
              </Box>
            )}
          </Card>
        </Grid>

        {/* Product Information */}
        <Grid item xs={12} md={6}>
          <Box
            sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}
          >
            {/* Product Title */}
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
              {product.title}
            </Typography>

            {/* Rating */}
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Rating value={rating} readOnly size="medium" />
              <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                ({rating}.0 stars)
              </Typography>
            </Box>

            {/* Price */}
            <Typography
              variant="h3"
              color="success.main"
              gutterBottom
              sx={{ fontWeight: 'bold' }}
            >
              ${product.price}
            </Typography>

            {/* Category */}
            {product.category && (
              <Box sx={{ mb: 3 }}>
                <Chip
                  label={product.category.name}
                  color="primary"
                  variant="outlined"
                  size="medium"
                />
              </Box>
            )}

            <Divider sx={{ my: 3 }} />

            {/* Description */}
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Description
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              paragraph
              sx={{ mb: 3 }}
            >
              {product.description ||
                'No description available for this product.'}
            </Typography>

            <Divider sx={{ my: 3 }} />

            {/* Quantity Selector */}
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Quantity
            </Typography>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                mb: 4,
                gap: 2,
              }}
            >
              <IconButton
                onClick={() => handleQuantityChange(quantity - 1)}
                disabled={quantity <= 1}
                color="primary"
              >
                <RemoveIcon />
              </IconButton>

              <TextField
                size="small"
                type="number"
                value={quantity}
                onChange={(e) => handleQuantityChange(parseInt(e.target.value))}
                sx={{
                  width: 80,
                  '& .MuiInputBase-input': {
                    textAlign: 'center',
                    fontWeight: 'bold',
                    color: 'black',
                  },
                }}
                inputProps={{ min: 1 }}
              />

              <IconButton
                onClick={() => handleQuantityChange(quantity + 1)}
                color="primary"
              >
                <AddIcon />
              </IconButton>
            </Box>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column' }}>
              <Button
                variant="outlined"
                color="primary"
                size="large"
                startIcon={<ShoppingCartIcon />}
                onClick={handleAddToCartClick}
                sx={{
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                }}
              >
                Add to Cart
              </Button>

              <Button
                variant="contained"
                color="success"
                size="large"
                onClick={handleBuyClick}
                sx={{
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                }}
              >
                Buy Now
              </Button>
            </Box>

            {/* Product Info */}
            <Box
              sx={{ mt: 4, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}
            >
              <Typography variant="body2" color="text.secondary">
                <strong>Product ID:</strong> {product.id}
              </Typography>
              {product.category && (
                <Typography variant="body2" color="text.secondary">
                  <strong>Category:</strong> {product.category.name}
                </Typography>
              )}
              <Typography variant="body2" color="text.secondary">
                <strong>Availability:</strong> In Stock
              </Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}

export default ProductDetails;
