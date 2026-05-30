import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

// Import your pages here
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import RingsPage from "./pages/RingsPage";
import EarringsPage from "./pages/EarringsPage"; 
import PendantsPage from "./pages/PendantsPage";
import ChainsPage from "./pages/ChainsPage";
import TrackOrderPage from "./pages/TrackOrderPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import ProfilePage from "./pages/ProfilePage";
import AdminDashboard from "./pages/AdminDashboard";

import CustomCursor from "./components/CustomCursor";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  // ================= AUTO-HIDE SCROLLBAR LOGIC =================
  useEffect(() => {
    let scrollTimeout;

    const handleScroll = () => {
      // Add class to show the scrollbar
      document.body.classList.add('is-scrolling');
      
      // Clear previous timeout
      clearTimeout(scrollTimeout);
      
      // Set a timer to remove the class (hide scrollbar) after 800ms of no scrolling
      scrollTimeout = setTimeout(() => {
        document.body.classList.remove('is-scrolling');
      }, 800); 
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  return (
    <BrowserRouter>
      {/* ================= SCROLL TO TOP HELPER ================= */}
      <ScrollToTop /> 

      {/* ================= GLOBAL STYLES ================= */}
      <style>{`
        /* Custom Luxury Scrollbar applied to the whole app */
        ::-webkit-scrollbar {
          width: 10px;
        }
        ::-webkit-scrollbar-track {
          background: #140904;
          border-left: 1px solid #2a1d13;
        }
        
        /* 1. Default state: Invisible (Transparent) */
        ::-webkit-scrollbar-thumb {
          background-color: transparent;
          border-radius: 8px;
          border: 2px solid transparent;
          background-clip: padding-box;
        }

        /* 2. Active state: Turns Gold when body has 'is-scrolling' class */
        body.is-scrolling ::-webkit-scrollbar-thumb {
          background-color: #d4af37;
          border-color: #140904;
        }

        /* Hover effect while it is visible */
        body.is-scrolling ::-webkit-scrollbar-thumb:hover {
          background-color: #e7c55c;
        }
      `}</style>

      {/* Universal Custom Cursor rendering on all pages */}
      <CustomCursor />

      {/* ================= ROUTING ================= */}
      <Routes>
        {/* I have removed the hardcoded mock redirect loop here. 
          Now, navigating to "/" will always show the HomePage, 
          and navigating to "/login" will always show the LoginPage.
        */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Category Pages & Other Routes */}
        <Route path="/rings" element={<RingsPage />} />
        <Route path="/earrings" element={<EarringsPage />} />
        <Route path="/pendants" element={<PendantsPage />} />
        <Route path="/chains" element={<ChainsPage />} />
        <Route path="/track-order" element={<TrackOrderPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/admin" element={<AdminDashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;