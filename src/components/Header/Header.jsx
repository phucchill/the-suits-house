// src/components/Header/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, AccountCircle } from '@mui/icons-material';
import logo from '../../Assets/logo.png';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        {/* 1. Cụm Logo */}
        <Link to="/" className="logo">
          <img src={logo} alt="Logo" />
        </Link>

        {/* 2. Cụm Menu điều hướng */}
        <nav className="nav-menu">
          <Link to="/">TRANG CHỦ</Link>
          <Link to="/products">SẢN PHẨM</Link>
          <Link to="/news">TIN TỨC</Link>
          <Link to="/policy">CHÍNH SÁCH</Link>
        </nav>

        {/* 3. Cụm Hành động (Search, Cart, User) */}
        <div className="header-actions">
          <div className="search-box">
            <input type="text" placeholder="Tìm kiếm..." />
            <Search className="icon-search" />
          </div>
          <div className="action-icons">
            <Link to="/account"><AccountCircle /></Link>
            <Link to="/cart" className="cart-icon">
              <ShoppingCart />
              <span className="cart-count">0</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;