// src/components/Logo/Logo.jsx hoặc Header.jsx
import React from 'react';
// 1. Import logo như một module (nhớ viết đúng hoa/thường của thư mục Assets)
import logoSuit from '../../Assets/logo.png'; // Hoặc logo.svg tùy định dạng của bạn

const Logo = () => {
  return (
    <div className="logo-container">
      {/* 2. Sử dụng biến đã import */}
      <img 
        src={logoSuit} 
        alt="The Suits House Logo" 
        style={{ width: '150px', height: 'auto' }} 
      />
    </div>
  );
};

export default Logo;