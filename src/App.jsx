import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import Layout/Components dùng chung
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import BackTop from "./components/BackTop/BackTop";

// Import Pages
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import NewsPage from "./pages/NewsPage";
import NewsDetailPage from "./pages/NewsDetailPage";
import CartPage from "./pages/CartPage";
import PaymentPage from "./pages/PaymentPage";
import AccountPage from "./pages/AccountPage";
import PolicyPage from "./pages/PolicyPage";
import LoginForm from "./pages/LoginForm";
// import SignupForm from "./pages/SignupForm";

// Import CSS chung
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Header luôn hiển thị ở mọi trang */}
        <Header />

        {/* Khu vực nội dung thay đổi theo URL */}
        <main className="main-content" style={{ minHeight: "70vh" }}>
          <Routes>
            {/* Trang chủ */}
            <Route path="/" element={<HomePage />} />

            {/* Trang sản phẩm */}
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />

            {/* Trang tin tức */}
            <Route path="/news" element={<NewsPage />} />
            <Route path="/news/:id" element={<NewsDetailPage />} />

            {/* Giỏ hàng & Thanh toán */}
            <Route path="/cart" element={<CartPage />} />
            <Route path="/payment" element={<PaymentPage />} />

            {/* Tài khoản & Form */}
            <Route path="/account" element={<AccountPage />} />
            <Route path="/login" element={<LoginForm />} />
            {/* <Route path="/signup" element={<SignupForm />} /> */}

            {/* Chính sách */}
            <Route path="/policy" element={<PolicyPage />} />
            
            {/* Route dự phòng nếu sai URL (404) */}
            <Route path="*" element={<div style={{padding: "50px", textAlign: "center"}}><h2>404 - Không tìm thấy trang</h2></div>} />
          </Routes>
        </main>

        {/* Nút cuộn lên đầu trang & Footer */}
        <BackTop />
        <Footer />
      </div>
    </Router>
  );
}

export default App;