import React, { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from './components/login';
import EcommerceNavbar from './components/EcommerceNavbar';
import Products from './components/Products';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart';
import Offers from './components/Offers';
import MyAccount from './components/MyAccount';
import Orders from './components/Orders';
import ForgetPass from './components/forgetPass';
import Signup from './components/SignUp';
import AdminPanel from './components/Adminpannel';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './index.css';

function App() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [orders, setOrders] = useState([]);
  const [customProducts, setCustomProducts] = useState([]);
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  const handleBuy = (product) => {
    const isGuest = localStorage.getItem('guest') === 'true';
    if (isGuest) {
      alert('Please log in to complete your purchase.');
      navigate('/login');
      return;
    }
    setOrders((prev) => [...prev, product]);
    navigate('/orders');
  };

  const handleRemoveFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/Login" />} />
        <Route path="/Login" element={<Login />} />
        <Route
          path="/home"
          element={
            <>
              <EcommerceNavbar
                cart={cart}
                onCartClick={() => navigate('/cart')}
                onSearch={setSearchTerm}
              />
              <Products
                handleAddToCart={handleAddToCart}
                searchTerm={searchTerm}
                handleBuy={handleBuy}
                customProducts={customProducts}
              />
            </>
          }
        />

        <Route
          path="/product/:id"
          element={
            <>
              <EcommerceNavbar
                cart={cart}
                onCartClick={() => navigate('/cart')}
                onSearch={setSearchTerm}
              />
              <ProductDetails
                handleAddToCart={handleAddToCart}
                handleBuy={handleBuy}
              />
            </>
          }
        />

        <Route
          path="/cart"
          element={
            <>
              <EcommerceNavbar
                cart={cart}
                onCartClick={() => navigate('/cart')}
                onSearch={setSearchTerm}
              />
              <Cart cart={cart} setCart={setCart} />
            </>
          }
        />

        <Route
          path="/offers"
          element={
            <>
              <EcommerceNavbar
                cart={cart}
                onCartClick={() => navigate('/cart')}
                onSearch={setSearchTerm}
              />
              <Offers />
            </>
          }
        />

        <Route
          path="/orders"
          element={
            <>
              <EcommerceNavbar
                cart={cart}
                onCartClick={() => navigate('/cart')}
                onSearch={setSearchTerm}
              />
              <Orders orders={orders} />
            </>
          }
        />

        <Route
          path="/account"
          element={
            <>
              <EcommerceNavbar
                cart={cart}
                onCartClick={() => navigate('/cart')}
                onSearch={setSearchTerm}
              />
              <MyAccount />
            </>
          }
        />
        <Route
          path="/admin"
          element={
            <>
              <EcommerceNavbar
                cart={cart}
                onCartClick={() => navigate('/cart')}
                onSearch={setSearchTerm}
              />
              <AdminPanel
                customProducts={customProducts}
                setCustomProducts={setCustomProducts}
              />
            </>
          }
        />
        <Route path="/ForgetPass" element={<ForgetPass />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </>
  );
}

export default App;
