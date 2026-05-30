import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom"; // <-- Imported useNavigate
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

// --- Framer Motion Variants ---
const navbarVariants = {
  hidden: { y: "-100%", transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  visible: { y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
};

const dropdownVariants = {
  hidden: { opacity: 0, scale: 0.95, y: -10, transition: { duration: 0.2 } },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, type: "spring", stiffness: 300, damping: 24 } },
  exit: { opacity: 0, scale: 0.95, y: -10, transition: { duration: 0.2 } }
};

const drawerVariants = {
  hidden: { x: "100%", transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  visible: { x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { x: "100%", transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
};

const mobileMenuVariants = {
  hidden: { opacity: 0, height: 0, transition: { duration: 0.3, ease: "easeInOut" } },
  visible: { opacity: 1, height: "auto", transition: { duration: 0.3, ease: "easeInOut" } },
  exit: { opacity: 0, height: 0, transition: { duration: 0.3, ease: "easeInOut" } }
};

export default function Navbar({ cartItems = [], setCartItems }) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  
  const navRef = useRef(null);
  const navigate = useNavigate(); // <-- Initialize navigate hook

  /* SCROLL */
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setShowNotifications(false);
        setShowProfile(false);
        setShowMobileMenu(false); 
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  /* CLICK OUTSIDE */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setShowNotifications(false);
        setShowProfile(false);
        setShowMobileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* BODY SCROLL LOCK */
  useEffect(() => {
    if (showCart) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [showCart]);

  /* SIGN OUT HANDLER */
  const handleSignOut = () => {
    // 1. Close all menus
    setShowProfile(false);
    setShowMobileMenu(false);
    
    // 2. Clear authentication (Adapt this to your specific auth logic: Context, Redux, Cookies, etc.)
    localStorage.removeItem("authToken"); 
    localStorage.removeItem("user");
    // sessionStorage.clear(); 
    
    // 3. Redirect to login page
    navigate("/login");
  };

  const notifications = [
    { id: 1, title: "Order Shipped", desc: "Your order is on the way", time: "2h ago", unread: true },
    { id: 2, title: "Special Offer", desc: "Get 10% off today", time: "1d ago", unread: false },
  ];

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const total = cartItems.reduce(
    (acc, item) => acc + parseInt(item.price.replace("₹", "")) * item.qty,
    0
  );

  const increaseQty = (index) => {
    const updated = [...cartItems];
    updated[index].qty += 1;
    setCartItems(updated);
  };

  const decreaseQty = (index) => {
    const updated = [...cartItems];
    if (updated[index].qty > 1) {
      updated[index].qty -= 1;
    }
    setCartItems(updated);
  };

  const removeItem = (index) => {
    setCartItems(cartItems.filter((_, i) => i !== index));
  };

  /* TOGGLES */
  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
    setShowProfile(false);
    setShowCart(false);
    setShowMobileMenu(false);
  };

  const toggleProfile = () => {
    setShowProfile(!showProfile);
    setShowNotifications(false);
    setShowCart(false);
    setShowMobileMenu(false);
  };

  const openCart = () => {
    setShowCart(true);
    setShowNotifications(false);
    setShowProfile(false);
    setShowMobileMenu(false);
  };

  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
    setShowNotifications(false);
    setShowProfile(false);
    setShowCart(false);
  };

  return (
    <>
      {/* HEADER */}
      <motion.header
        ref={navRef}
        variants={navbarVariants}
        initial="visible"
        animate={isVisible ? "visible" : "hidden"}
        className="fixed top-0 left-0 w-full z-50 shadow-sm"
      >
        {/* TOP BAR */}
        <div className="bg-[#140904] h-[30px] overflow-hidden whitespace-nowrap flex items-center">
          <div className="animate-marquee text-[#d4af37] text-[10px] md:text-[11px] tracking-[3px] md:tracking-[4px] uppercase font-medium">
            ✦ BUY 2 GET 1 FREE ✦ FREE SHIPPING ✦ COD AVAILABLE ✦ BUY 2 GET 1 FREE ✦ FREE SHIPPING ✦
          </div>
        </div>

        {/* NAVBAR */}
        <nav className="bg-[#f8f6f2] border-b border-[#e9dfcf] relative">
          <div className="max-w-[1600px] mx-auto h-[70px] md:h-[78px] px-5 md:px-12 flex items-center justify-between">
            
            {/* MOBILE MENU BUTTON */}
            <button 
              className="lg:hidden text-[#1b1208] text-[24px]"
              onClick={toggleMobileMenu}
              aria-label="Toggle Menu"
            >
              {showMobileMenu ? <FiX /> : <FiMenu />}
            </button>

            {/* LOGO */}
            <Link
              to="/"
              onClick={() => setShowMobileMenu(false)}
              className="text-[#1b1208] text-[22px] md:text-[28px] tracking-[3px] md:tracking-[4px] uppercase font-bold text-center flex-1 lg:flex-none lg:text-left"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              ASHOK <span className="text-[#d4af37] text-[18px] md:text-[24px]">✦</span>
            </Link>

            {/* DESKTOP MENU */}
            <div
              className="hidden lg:flex items-center gap-10 text-[#2a1d13] uppercase tracking-[3px] text-[12px] font-medium"
              style={{ fontFamily: '"Montserrat", sans-serif' }}
            >
              <Link to="/rings" className="hover:text-[#d4af37] transition">Rings</Link>
              <Link to="/earrings" className="hover:text-[#d4af37] transition">Earrings</Link>
              <Link to="/pendants" className="hover:text-[#d4af37] transition">Pendants</Link>
              <Link to="/chains" className="hover:text-[#d4af37] transition">Chains</Link>
              <Link to="/track-order" className="hover:text-[#d4af37] transition">Track Order</Link>
            </div>

            {/* ICONS */}
            <div className="flex items-center gap-5 md:gap-7 text-[#2a1d13]">
              
              <Link 
                to="/admin" 
                className="hidden lg:flex items-center gap-2 border border-[#ece2d3] px-4 py-2 text-[#1b1208] text-[11px] font-bold uppercase tracking-[2px] hover:border-[#d4af37] hover:text-[#d4af37] transition-all bg-white"
              >
                ⚙ ADMIN
              </Link>
              
              {/* NOTIFICATIONS */}
              <div className="relative">
                <button
                  onClick={toggleNotifications}
                  className={`relative transition-colors duration-300 ${
                    showNotifications ? "text-[#d4af37]" : "hover:text-[#d4af37]"
                  }`}
                  aria-label="Notifications"
                >
                  <svg width="20" height="20" className="md:w-[22px] md:h-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                  </svg>
                  <span className="absolute -top-1.5 -right-2 bg-[#d4af37] text-[#140904] text-[9px] md:text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    2
                  </span>
                </button>

                {/* NOTIFICATION DROPDOWN */}
                <AnimatePresence>
                  {showNotifications && (
                    <motion.div
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="absolute top-[40px] right-[-60px] md:right-[-10px] w-[280px] md:w-[320px] bg-white border border-[#e9dfcf] shadow-xl origin-top-right z-50"
                    >
                      <div className="px-5 py-4 border-b border-[#ece2d3]">
                        <h3 className="text-[12px] md:text-[13px] uppercase tracking-[2px] text-[#140904] font-bold">Notifications</h3>
                      </div>
                      {notifications.map((notif) => (
                        <div key={notif.id} className="px-5 py-4 border-b border-[#f3eee6] hover:bg-[#faf8f4] cursor-pointer transition">
                          <h4 className="text-[12px] md:text-[13px] font-bold text-[#1b1208]">{notif.title}</h4>
                          <p className="text-[#7a6f62] text-[11px] md:text-[12px] mt-0.5">{notif.desc}</p>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* PROFILE */}
              <div className="relative hidden sm:block">
                <button
                  onClick={toggleProfile}
                  className={`relative transition-colors duration-300 ${
                    showProfile ? "text-[#d4af37]" : "hover:text-[#d4af37]"
                  }`}
                  aria-label="Profile"
                >
                  <svg width="20" height="20" className="md:w-[22px] md:h-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </button>

                {/* PROFILE DROPDOWN */}
                <AnimatePresence>
                  {showProfile && (
                    <motion.div
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="absolute top-[40px] right-[-10px] w-[260px] md:w-[280px] bg-white border border-[#e9dfcf] shadow-xl origin-top-right z-50"
                    >
                      <div className="flex flex-col items-center justify-center pt-8 pb-6 border-b border-[#ece2d3] bg-[#fdfbf7]">
                        <div
                          className="w-[60px] h-[60px] md:w-[70px] md:h-[70px] rounded-full bg-[#140904] text-[#d4af37] flex items-center justify-center text-[26px] md:text-[30px] font-bold mb-3 md:mb-4 shadow-md"
                          style={{ fontFamily: '"Playfair Display", serif' }}
                        >
                          A
                        </div>
                        <h3
                          className="text-[#140904] text-[17px] md:text-[19px] font-bold mb-1"
                          style={{ fontFamily: '"Playfair Display", serif' }}
                        >
                          Ashok Kumar
                        </h3>
                        <p className="text-[#8c7a65] text-[10px] md:text-[12px] font-medium tracking-[1px] uppercase">Gold Member</p>
                      </div>

                      <div className="flex flex-col py-2">
                        <Link to="/profile" onClick={() => setShowProfile(false)} className="px-6 py-3 text-[12px] md:text-[13px] font-semibold text-[#140904] hover:bg-[#f8f6f2] transition flex items-center gap-3">
                          <span className="text-[#d4af37] text-[16px]">✦</span> My Profile
                        </Link>
                        <Link to="/profile?tab=wishlist" onClick={() => setShowProfile(false)} className="px-6 py-3 text-[12px] md:text-[13px] font-semibold text-[#140904] hover:bg-[#f8f6f2] transition flex items-center gap-3">
                          <span className="text-[#d4af37] text-[16px]">♡</span> My Wishlist
                        </Link>
                        <Link to="/profile?tab=orders" onClick={() => setShowProfile(false)} className="px-6 py-3 text-[12px] md:text-[13px] font-semibold text-[#140904] hover:bg-[#f8f6f2] transition flex items-center gap-3">
                          <span className="text-[#d4af37] text-[16px]">📦</span> Order History
                        </Link>
                        <div className="border-t border-[#ece2d3] my-1"></div>
                        
                        {/* SIGN OUT BUTTON */}
                        <button 
                          onClick={handleSignOut} 
                          className="px-6 py-3 text-[12px] md:text-[13px] font-bold text-[#8c7a65] hover:text-[#140904] hover:bg-[#f8f6f2] transition text-left w-full uppercase tracking-[2px]"
                        >
                          Sign Out
                        </button>
                        
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* CART */}
              <button onClick={openCart} className="relative hover:text-[#d4af37] transition" aria-label="Cart">
                <svg width="20" height="20" className="md:w-[22px] md:h-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 7V5a4 4 0 0 1 8 0v2"></path>
                  <rect x="3" y="7" width="18" height="15" rx="1"></rect>
                </svg>
                <span className="absolute -top-1.5 -right-2 bg-[#d4af37] text-[#140904] text-[9px] md:text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>

          {/* MOBILE DROPDOWN MENU */}
          <AnimatePresence>
            {showMobileMenu && (
              <motion.div
                variants={mobileMenuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="lg:hidden absolute top-[70px] left-0 w-full bg-[#f8f6f2] border-b border-[#e9dfcf] shadow-md z-40 overflow-hidden"
              >
                <div className="flex flex-col py-4 px-6 text-[#1b1208] uppercase tracking-[2px] text-[12px] font-bold" style={{ fontFamily: '"Montserrat", sans-serif' }}>
                  <Link to="/rings" onClick={() => setShowMobileMenu(false)} className="py-4 border-b border-[#ece2d3] hover:text-[#d4af37]">Rings</Link>
                  <Link to="/earrings" onClick={() => setShowMobileMenu(false)} className="py-4 border-b border-[#ece2d3] hover:text-[#d4af37]">Earrings</Link>
                  <Link to="/pendants" onClick={() => setShowMobileMenu(false)} className="py-4 border-b border-[#ece2d3] hover:text-[#d4af37]">Pendants</Link>
                  <Link to="/chains" onClick={() => setShowMobileMenu(false)} className="py-4 border-b border-[#ece2d3] hover:text-[#d4af37]">Chains</Link>
                  <Link to="/track-order" onClick={() => setShowMobileMenu(false)} className="py-4 border-b border-[#ece2d3] hover:text-[#d4af37]">Track Order</Link>
                  
                  {/* MOBILE PROFILE & SIGN OUT */}
                  <Link to="/profile" onClick={() => setShowMobileMenu(false)} className="py-4 border-b border-[#ece2d3] hover:text-[#d4af37] sm:hidden">My Profile</Link>
                  <Link to="/admin" onClick={() => setShowMobileMenu(false)} className="py-4 border-b border-[#ece2d3] text-[#d4af37]">⚙ Admin Panel</Link>
                  <button 
                    onClick={handleSignOut} 
                    className="py-4 text-left text-[#8c7a65] hover:text-[#140904] sm:hidden"
                  >
                    SIGN OUT
                  </button>
                  
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>

      {/* SPACER */}
      <div className="h-[100px] md:h-[108px]"></div>

      {/* CART OVERLAY */}
      <AnimatePresence>
        {showCart && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setShowCart(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[90]"
          />
        )}
      </AnimatePresence>

      {/* CART DRAWER */}
      <AnimatePresence>
        {showCart && (
          <motion.div
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 h-[100dvh] w-full max-w-[520px] bg-[#f8f6f2] z-[100] shadow-[-10px_0_40px_rgba(0,0,0,0.12)] flex flex-col"
          >
            {/* HEADER */}
            <div className="h-[80px] md:h-[100px] border-b border-[#eadfcd] flex items-center justify-between px-5 md:px-7 shrink-0 bg-[#f8f6f2]">
              <h2 className="text-[32px] md:text-[42px] text-[#140904]" style={{ fontFamily: '"Playfair Display", serif' }}>
                Your Cart
              </h2>
              <button 
                onClick={() => setShowCart(false)} 
                className="text-[#b59b6b] text-[32px] md:text-[40px] hover:text-[#140904] transition"
                aria-label="Close Cart"
              >
                ×
              </button>
            </div>

            {/* BODY */}
            <div className="flex-1 overflow-y-auto px-5 md:px-7 py-5 md:py-7 bg-white">
              {cartItems.length === 0 ? (
                <div className="h-full flex items-center justify-center text-[#99876f] text-[14px]">
                  Your cart is currently empty.
                </div>
              ) : (
                cartItems.map((item, index) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    key={index} 
                    className="border-b border-[#eadfcd] pb-5 md:pb-6 mb-5 md:mb-6 flex gap-4 md:gap-5"
                  >
                    <div className="w-[70px] h-[70px] md:w-[90px] md:h-[90px] overflow-hidden bg-[#ecd78c] shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-[16px] md:text-[20px] text-[#140904] leading-tight" style={{ fontFamily: '"Playfair Display", serif' }}>
                        {item.name}
                      </h3>
                      <p className="text-[#c9a84c] font-bold text-[22px] md:text-[28px] mt-1">
                        {item.price}
                      </p>
                      
                      <div className="flex items-center justify-between mt-3 md:mt-4">
                        <div className="flex items-center gap-2 md:gap-3">
                          <button onClick={() => decreaseQty(index)} className="w-7 h-7 md:w-8 md:h-8 border border-[#eadfcd] bg-[#fdfbf7] flex items-center justify-center hover:bg-[#ece2d3] transition">−</button>
                          <span className="font-semibold text-[13px] md:text-[14px] w-4 text-center">{item.qty}</span>
                          <button onClick={() => increaseQty(index)} className="w-7 h-7 md:w-8 md:h-8 border border-[#eadfcd] bg-[#fdfbf7] flex items-center justify-center hover:bg-[#ece2d3] transition">+</button>
                        </div>
                        <button onClick={() => removeItem(index)} className="text-[#a88b61] text-[11px] md:text-[12px] uppercase tracking-[1px] hover:text-[#140904] font-bold underline underline-offset-4">
                          Remove
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* FOOTER */}
            <div className="bg-[#f3efe8] border-t border-[#eadfcd] p-5 md:p-7 shrink-0 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
              <div className="flex justify-between items-center mb-5 md:mb-7">
                <span className="text-[#140904] text-[20px] md:text-[28px] font-medium">TOTAL</span>
                <span className="text-[#140904] text-[32px] md:text-[44px]" style={{ fontFamily: '"Playfair Display", serif' }}>
                  ₹{total}
                </span>
              </div>
              <Link 
                to="/cart"
                onClick={() => setShowCart(false)}
                className="w-full h-[54px] md:h-[58px] bg-[#140904] text-white tracking-[3px] md:tracking-[4px] uppercase text-[11px] md:text-[12px] font-bold hover:bg-[#d4af37] hover:text-[#140904] transition flex items-center justify-center"
              >
                Proceed To Checkout
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}