import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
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
} from '@mui/material';
import { CircularProgress } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import VisibilityIcon from '@mui/icons-material/Visibility';
import Footer from './Foter';

function Products({
  handleBuy,
  handleAddToCart,
  searchTerm = '',
  customProducts = [],
}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantities, setQuantities] = useState({});
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const offerId = searchParams.get('offerId');

  useEffect(() => {
    fetch('https://api.escuelajs.co/api/v1/products?limit=100')
      .then((res) => res.json())
      .then((data) => {
        const allProducts = [...customProducts, ...data];
        setProducts(allProducts);

        const initialQuantities = {};
        allProducts.forEach((p) => {
          initialQuantities[p.id] = 1;
        });
        setQuantities(initialQuantities);

        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching products:', err);
        setLoading(false);
      });
  }, [customProducts]);

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          mt: 5,
          marginTop: '30%',
        }}
      >
        <CircularProgress color="warning" />
      </Box>
    );
  }

  const filteredProducts = products.filter((p) =>
    p.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getValidImage = (images) => {
    if (Array.isArray(images) && images.length > 0) {
      const valid = images.find(
        (img) =>
          typeof img === 'string' &&
          img.startsWith('http') &&
          !img.includes('broken') &&
          !img.includes('undefined')
      );
      return valid || 'https://via.placeholder.com/200x150?text=No+Image';
    }
    return 'https://via.placeholder.com/200x150?text=No+Image';
  };

  const handleQuantityChange = (id, value) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, value),
    }));
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  // Default handlers if not provided as props
  const defaultHandleAddToCart = (product) => {
    console.log('Add to cart:', product);
    alert(`Added ${product.title} to cart!`);
  };

  const defaultHandleBuy = (product) => {
    console.log('Buy now:', product);
    alert(`Buying ${product.title} now!`);
  };

  const onAddToCart = handleAddToCart || defaultHandleAddToCart;
  const onBuy = handleBuy || defaultHandleBuy;

  return (
    <div
      className="page-content"
      style={{ padding: '20px', marginTop: '80px', alignItems: 'center' }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
        <Button variant="outlined" onClick={() => navigate(-1)}>
          ← Back
        </Button>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          Products
        </Typography>
      </Box>

      {offerId && (
        <Chip
          label={`Viewing products for Offer #${offerId}`}
          color="primary"
          sx={{ mb: 3 }}
        />
      )}

      <Grid container justifyContent={'center'} spacing={3} sx={{ mb: 6 }}>
        {filteredProducts.map((product) => (
          <Grid item xs={12} sm={6} md={3} key={product.id}>
            <Card
              sx={{
                height: 650,
                width: 355,
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 3,
                boxShadow: 3,
                transition: '0.3s',
                '&:hover': { boxShadow: 6, transform: 'scale(1.02)' },
                position: 'relative',
              }}
            >
              {/* ---------------- PRODUCT IMAGE (CLICKABLE) ---------------- */}
              <Box
                onClick={() => handleProductClick(product.id)}
                sx={{
                  cursor: 'pointer',
                  position: 'relative',
                  '&:hover .view-details-overlay': {
                    opacity: 1,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  alt={product.title}
                  height="100"
                  image={getValidImage(product.images)}
                  sx={{ height: 250, objectFit: 'cover', p: 2 }}
                />

                {/* View Details Overlay */}
                <Box
                  className="view-details-overlay"
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                    margin: 2,
                    borderRadius: 2,
                  }}
                >
                  <Box sx={{ textAlign: 'center', color: '#ff9800' }}>
                    <VisibilityIcon sx={{ fontSize: 40, mb: 1 }} />
                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                      View Details
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* ---------------- PRODUCT CONTENT ---------------- */}
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    mt: 1,
                    color: 'black',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    '&:hover': {
                      color: 'primary.main',
                      textDecoration: 'underline',
                    },
                  }}
                  noWrap
                  onClick={() => handleProductClick(product.id)}
                >
                  {product.title}
                </Typography>
                {/* Rating (mocked with product.id for demo purposes) */}
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Rating
                    value={((product.id ?? 0) % 5) + 1}
                    readOnly
                    size="small"
                  />
                </Box>
                <Typography variant="h6" color="green">
                  ${product.price}
                </Typography>
                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{ mb: 1 }}
                >
                  {product.category?.name}
                </Typography>
                {/* ---------------- QUANTITY CONTROL ---------------- */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                  }}
                >
                  <IconButton
                    onClick={() =>
                      handleQuantityChange(
                        product.id,
                        quantities[product.id] - 1
                      )
                    }
                  >
                    <RemoveIcon />
                  </IconButton>

                  <TextField
                    size="small"
                    type="number"
                    value={quantities[product.id] || 1}
                    onChange={(e) =>
                      handleQuantityChange(product.id, parseInt(e.target.value))
                    }
                    sx={{
                      width: 60,
                      textAlign: 'center',
                      '& .MuiInputBase-input': {
                        color: 'black',
                        fontWeight: 'bold',
                      },
                    }}
                    inputProps={{ min: 1 }}
                  />

                  {/* Increase quantity */}
                  <IconButton
                    onClick={() =>
                      handleQuantityChange(
                        product.id,
                        quantities[product.id] + 1
                      )
                    }
                  >
                    <AddIcon />
                  </IconButton>
                </Box>
                {/* ---------------- ACTION BUTTONS ---------------- */}
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  onClick={() =>
                    onAddToCart({
                      ...product,
                      quantity: quantities[product.id] || 1,
                    })
                  }
                >
                  Add to Cart
                </Button>{' '}
                <br />
                <br />
                <Button
                  variant="contained"
                  color="success"
                  fullWidth
                  onClick={() =>
                    onBuy({
                      ...product,
                      quantity: quantities[product.id] || 1,
                    })
                  }
                >
                  Buy Now
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ---------------- FOOTER ---------------- */}
      <Footer />
    </div>
  );
}

export default Products;
