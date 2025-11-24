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