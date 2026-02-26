import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// ✅ CONTEXTS
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";

// Pages
import Home from "./pages/Home";
import Clothing from "./pages/Clothing";
import Dresses from "./pages/Dresses";
import Tops from "./pages/Tops";
import BeautyProducts from "./pages/BeautyProducts";
import Search from "./pages/Search";

import About from "./pages/About";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";
import StoreLocator from "./pages/StoreLocator";
import FAQ from "./pages/FAQ";
import Shipping from "./pages/Shipping";
import Returns from "./pages/Returns";
import Support from "./pages/Support";

import Account from "./pages/Account";

// Product flow
import ProductPage from "./pages/ProductPage";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";   // ✅ ADDED

// Address
import Address from "./pages/Address";

// Order success
import OrderSuccess from "./pages/OrderSuccess";

// Wishlist
import Wishlist from "./pages/Wishlist";

// Admin
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

// My Orders
import MyOrders from "./pages/MyOrders";

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Navbar />

        <Routes>

          {/* WEBSITE */}
          <Route path="/" element={<Home />} />
          <Route path="/new" element={<Home />} />
          <Route path="/clothing" element={<Clothing />} />
          <Route path="/dresses" element={<Dresses />} />
          <Route path="/tops" element={<Tops />} />
          <Route path="/beauty-products" element={<BeautyProducts />} />

          {/* SEARCH */}
          <Route path="/search" element={<Search />} />

          {/* PRODUCT FLOW */}
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<Cart />} />

          {/* ADDRESS */}
          <Route path="/address" element={<Address />} />

          {/* CHECKOUT */}
          <Route path="/checkout" element={<Checkout />} />

          {/* ✅ PAYMENT */}
          <Route path="/payment" element={<Payment />} />

          {/* ORDER SUCCESS */}
          <Route path="/order-success" element={<OrderSuccess />} />

          {/* MY ORDERS */}
          <Route path="/my-orders" element={<MyOrders />} />

          {/* WISHLIST */}
          <Route path="/wishlist" element={<Wishlist />} />

          {/* STATIC */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/store-locator" element={<StoreLocator />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/support" element={<Support />} />

          {/* ACCOUNT */}
          <Route path="/account" element={<Account />} />

          {/* ADMIN */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

        </Routes>

        <Footer />
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
