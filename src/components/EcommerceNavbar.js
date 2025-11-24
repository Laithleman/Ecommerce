import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Badge,
  InputBase,
} from '@mui/material';
import Drawer from '@mui/material/Drawer';
import { styled, alpha } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircle from '@mui/icons-material/AccountCircle';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Menu from '@mui/material/Menu';
import ListItemIcon from '@mui/material/ListItemIcon';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import MenuItem from '@mui/material/MenuItem';
import { NavLink } from 'react-router-dom';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  marginLeft: theme.spacing(2),
  marginRight: theme.spacing(2),
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    width: '100%',
  },
}));

export default function EcommerceNavbar({ cart, onCartClick, onSearch }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleDrawer = (open) => () => setDrawerOpen(open);
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const adminStatus = localStorage.getItem('isAdmin');
    setIsAdmin(adminStatus === 'true');
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('isAdmin');
    navigate('/Login');
  };

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSearchChange = (e) => {
    onSearch(e.target.value);
  };

  return (
    <>
      <AppBar position="fixed">
        <Toolbar>
          <IconButton
            color="inherit"
            sx={{ mr: 2, display: { xs: 'inline-flex', md: 'none' } }}
            onClick={toggleDrawer(true)}
          >
            <MenuIcon />
          </IconButton>

          <Typography
            variant="h6"
            component="a"
            href="/"
            sx={{
              color: 'white',
              textDecoration: 'none',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <img
              src="/logo2.png"
              alt="Logo"
              style={{
                height: window.innerWidth < 600 ? '40px' : '70px',
                width: 'auto',
              }}
            />
          </Typography>

          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              ml: 3,
              flexGrow: 1,
              justifyContent: 'space-around',
            }}
          >
            <NavLink
              to="/home"
              className="nav-link"
              style={{ margin: '0 16px' }}
            >
              Shop
            </NavLink>
            <NavLink
              to="/offers"
              className="nav-link"
              style={{ margin: '0 16px' }}
            >
              Offers
            </NavLink>
            <NavLink
              to="/orders"
              className="nav-link"
              style={{ margin: '0 16px' }}
            >
              Orders
            </NavLink>
            <NavLink
              to="/account"
              className="nav-link"
              style={{ margin: '0 16px' }}
            >
              My Account
            </NavLink>
            {isAdmin && (
              <NavLink
                to="/admin"
                className="nav-link"
                style={{
                  margin: '0 16px',
                  color: '#FFD700',
                  fontWeight: 'bold',
                }}
              >
                🔧 Admin
              </NavLink>
            )}
          </Box>

          <Box
            sx={{
              flexGrow: 1,
              display: 'flex',
              justifyContent: 'center',
              maxWidth: { xs: '100%', md: '500px' },
            }}
          >
            <Search sx={{ width: '100%' }}>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Search…"
                onChange={handleSearchChange}
                sx={{ width: '100%' }}
              />
            </Search>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {isAdmin && (
              <IconButton
                color="inherit"
                onClick={() => navigate('/admin')}
                sx={{ display: { xs: 'inline-flex', md: 'none' } }}
              >
                <AdminPanelSettingsIcon sx={{ color: '#FFD700' }} />
              </IconButton>
            )}
            <IconButton color="inherit" onClick={onCartClick}>
              <Badge badgeContent={cart.length} color="error">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>

            <IconButton color="inherit" onClick={handleMenu}>
              <AccountCircle />
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              PaperProps={{
                sx: {
                  backgroundColor: '#ffffff',
                  color: '#000000',
                  backdropFilter: 'none',
                  backgroundImage: 'none',
                  boxShadow: '0px 8px 20px rgba(0,0,0,0.12)',
                  borderRadius: 1,
                  minWidth: 180,
                },
                className: 'profile-menu-paper',
              }}
            >
              <MenuItem disabled>
                {user ? `Hello, ${user.email}` : 'Guest'}
              </MenuItem>
              {isAdmin && (
                <MenuItem
                  disabled
                  sx={{ color: '#FFD700', fontWeight: 'bold' }}
                >
                  👑 Admin User
                </MenuItem>
              )}
              <MenuItem onClick={handleLogout}>Logout</MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        <List sx={{ width: 250 }}>
          <ListItem
            className="nav-link"
            button
            component={NavLink}
            to="/home"
            onClick={toggleDrawer(false)}
          >
            <ListItemText primary="Shop" />
          </ListItem>
          <ListItem
            className="nav-link"
            button
            component={NavLink}
            to="/offers"
            onClick={toggleDrawer(false)}
          >
            <ListItemText primary="Offers" />
          </ListItem>
          <ListItem
            className="nav-link"
            button
            component={NavLink}
            to="/orders"
            onClick={toggleDrawer(false)}
          >
            <ListItemText primary="Orders" />
          </ListItem>
          <ListItem
            className="nav-link"
            button
            component={NavLink}
            to="/account"
            onClick={toggleDrawer(false)}
          >
            <ListItemText primary="My Account" />
          </ListItem>

          {isAdmin && (
            <ListItem
              button
              component={NavLink}
              to="/admin"
              onClick={toggleDrawer(false)}
              sx={{
                backgroundColor: '#FFD700',
                '&:hover': { backgroundColor: '#FFC700' },
              }}
            >
              <ListItemIcon>
                <AdminPanelSettingsIcon />
              </ListItemIcon>
              <ListItemText
                primary="Admin Panel"
                primaryTypographyProps={{ fontWeight: 'bold' }}
              />
            </ListItem>
          )}
        </List>
      </Drawer>
    </>
  );
}
