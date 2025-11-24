import React from 'react';
import './Footer.css';
import { Typography } from '@mui/material';
export default function Footer() {
  return (
    <>
      <footer id="footer" className="section-p1">
        <div className="col">
          <h4>Contact</h4>
          <p>
            <strong>Address:</strong> 564 wellign road , street 43 ,
            alzakzakania
          </p>
          <p>
            <strong>Phone:</strong> +01 222 365 / (+91) 354657575
          </p>
          <p>
            <strong>Hours:</strong> 10:00 - 18:00, Mon - Sat
          </p>

          <div className="follow">
            <h4>Follow us</h4>
            <div className="icon">
              <i className="fa-brands fa-instagram"></i>
              <i className="fa-brands fa-youtube"></i>
              <i className="fa-brands fa-twitter"></i>
              <i className="fa-brands fa-facebook-f"></i>
            </div>
          </div>
        </div>

        <div className="col">
          <h4>About</h4>
          <a href="#">About us</a>
          <a href="#">Delivery Information</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Contact Us</a>
        </div>

        <div className="col">
          <h4>My Account</h4>
          <a href="#">Sign In</a>
          <a href="#">View Cart</a>
          <a href="#">My Wishlist</a>
          <a href="#">Track My Order</a>
          <a href="#">Help</a>
        </div>

        <div className="col install">
          <h4>Install App</h4>
          <p>From App Store or Google Play</p>
          <div className="row">
            <img className="img" src="/app.png" alt="App Store" />
            <img className="img" src="/app2.png" alt="Google Play" />
          </div>
          <p>Secured Payment Gateways</p>
          <img
            style={{ height: '60px', width: '100%', cursor: 'pointer' }}
            src="/pay.png"
            alt="payment"
          />
        </div>
      </footer>
      <hr />
      <Typography
        variant="body2"
        style={{ marginTop: '10px', textAlign: 'center', margin: '20px ' }}
      >
        ©2001, Tech2 etc, HTML-CSS ecommerce template
      </Typography>
    </>
  );
}
