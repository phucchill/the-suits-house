import React from 'react';
import { products } from '../data'; // Giả sử bạn có dữ liệu trong data.js

const ProductsPage = () => {
  return (
    <div className="products-page">
      <h2>Danh mục sản phẩm</h2>
      <div className="product-list">
        {products.map(product => (
          <div key={product.id} className="product-item">
            <h3>{product.name}</h3>
            <p>{product.price} VND</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;