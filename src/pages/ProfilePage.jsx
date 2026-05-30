import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiUser, FiPackage, FiLogOut, FiCheckCircle, FiEdit2, FiTruck, FiBox } from "react-icons/fi";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import Layout from "../components/Layout";

// --- FRAMER MOTION VARIANTS ---
const pageVariants = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -15, transition: { duration: 0.4, ease: "easeInOut" } }
};

const tabContentVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: "easeInOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
};

export default function ProfilePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");
  
  // --- PROFILE EDIT STATES ---
  const [isEditing, setIsEditing] = useState(false);
  const [toast, setToast] = useState("");
  
  // User Data State
  const [profileData, setProfileData] = useState({
    firstName: "Ashok",
    lastName: "Kumar",
    email: "ashok.kumar@example.com",
    phone: "+91 98765 43210"
  });

  // Read URL parameters to set the initial tab
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get("tab");
    if (tab) setActiveTab(tab);
    window.scrollTo(0, 0);
  }, [location]);

  // --- HANDLERS ---
  const showToastMessage = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = () => {
    setIsEditing(false);
    showToastMessage("Profile Updated Successfully");
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleSignOut = () => {
    // Simulate clearing auth tokens
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  // --- MOCK DATA ---
  const wishlistItems = [
    { id: 1, name: "14K Hallmark Diamond Studs", price: "₹9,706", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=400&auto=format&fit=crop" },
    { id: 2, name: "Rose Gold Pendant", price: "₹4,200", image: "https://images.unsplash.com/photo-1589893570222-6b94154fa7b8?q=80&w=400&auto=format&fit=crop" },
  ];

  const orderHistory = [
    { id: "ORD-98234", date: "May 12, 2026", status: "Delivered", total: "₹12,450", items: 2 },
    { id: "ORD-87112", date: "April 04, 2026", status: "Processing", total: "₹3,900", items: 1 },
  ];

  return (
    <Layout>
      <style>{`
        h1, h2, h3, p, span, div, section { caret-color: transparent; }
        input { caret-color: auto; }
        /* Hide scrollbar for mobile tabs */
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* ================= TOAST NOTIFICATION ================= */}
      <div
        className={`fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-[9999] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          toast ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 pointer-events-none"
        }`}
      >
        <div className="bg-[#140904] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-[#2a1d13]">
          <FiCheckCircle className="text-[#d4af37] text-[18px]" />
          <p className="text-[13px] font-semibold antialiased" style={{ fontFamily: '"Montserrat", sans-serif' }}>{toast}</p>
        </div>
      </div>

      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="w-full"
      >
        {/* ================= PAGE HERO ================= */}
        <div className="bg-[#140904] text-white py-16 px-6 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:32px_32px]" />
          <div className="relative z-10">
            <h1 className="text-[36px] md:text-[46px] text-white antialiased font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>
              My Account
            </h1>
            <p className="text-[#b89d62] text-[12px] md:text-[13px] tracking-[3px] uppercase mt-2 antialiased">
              Welcome back, {profileData.firstName}
            </p>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-16 min-h-[60vh] flex flex-col lg:flex-row gap-8 lg:gap-16">
          
          {/* ================= SIDEBAR / MOBILE TABS ================= */}
          <div className="w-full lg:w-[280px] flex-shrink-0">
            <div className="bg-[#fdfbf7] border border-[#ece2d3] p-6 lg:p-8 lg:sticky lg:top-[120px]">
              
              {/* Profile Avatar (Hidden on small screens to save space) */}
              <div className="hidden lg:flex flex-col items-center justify-center border-b border-[#ece2d3] pb-6 mb-6">
                 <div className="w-[80px] h-[80px] rounded-full bg-[#140904] text-[#d4af37] flex items-center justify-center text-[36px] font-bold mb-4 shadow-lg" style={{ fontFamily: '"Playfair Display", serif' }}>
                   {profileData.firstName.charAt(0)}
                 </div>
                 <h3 className="text-[#140904] text-[20px] font-bold mb-1" style={{ fontFamily: '"Playfair Display", serif' }}>
                   {profileData.firstName} {profileData.lastName}
                 </h3>
                 <p className="text-[#8c7a65] text-[11px] font-bold tracking-[2px] uppercase">Gold Member</p>
              </div>

              {/* Navigation Tabs (Scrollable horizontally on mobile) */}
              <nav className="flex overflow-x-auto hide-scrollbar gap-2 lg:flex-col lg:gap-2">
                <button 
                  onClick={() => { setActiveTab("profile"); setIsEditing(false); }}
                  className={`flex-shrink-0 flex items-center gap-3 text-left px-4 py-3 text-[12px] lg:text-[13px] font-bold uppercase tracking-[1.5px] transition-all duration-300 rounded-sm lg:rounded-none ${activeTab === "profile" ? "bg-[#140904] text-[#d4af37]" : "bg-white lg:bg-transparent text-[#8c7a65] border border-[#ece2d3] lg:border-transparent hover:bg-[#ece2d3] hover:text-[#140904]"}`}
                >
                  <FiUser className="text-[16px]" /> Profile
                </button>
                <button 
                  onClick={() => { setActiveTab("orders"); setIsEditing(false); }}
                  className={`flex-shrink-0 flex items-center gap-3 text-left px-4 py-3 text-[12px] lg:text-[13px] font-bold uppercase tracking-[1.5px] transition-all duration-300 rounded-sm lg:rounded-none ${activeTab === "orders" ? "bg-[#140904] text-[#d4af37]" : "bg-white lg:bg-transparent text-[#8c7a65] border border-[#ece2d3] lg:border-transparent hover:bg-[#ece2d3] hover:text-[#140904]"}`}
                >
                  <FiPackage className="text-[16px]" /> Orders
                </button>
                <button 
                  onClick={() => { setActiveTab("wishlist"); setIsEditing(false); }}
                  className={`flex-shrink-0 flex items-center justify-between min-w-[140px] text-left px-4 py-3 text-[12px] lg:text-[13px] font-bold uppercase tracking-[1.5px] transition-all duration-300 rounded-sm lg:rounded-none ${activeTab === "wishlist" ? "bg-[#140904] text-[#d4af37]" : "bg-white lg:bg-transparent text-[#8c7a65] border border-[#ece2d3] lg:border-transparent hover:bg-[#ece2d3] hover:text-[#140904]"}`}
                >
                  <div className="flex items-center gap-3">
                    <FaRegHeart className="text-[16px]" /> Wishlist
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${activeTab === "wishlist" ? "bg-[#d4af37] text-[#140904]" : "bg-[#ece2d3] text-[#140904]"}`}>{wishlistItems.length}</span>
                </button>
                
                {/* Desktop Sign Out */}
                <button 
                  onClick={handleSignOut}
                  className="hidden lg:flex items-center gap-3 w-full text-left px-4 py-3 text-[13px] font-bold uppercase tracking-[1.5px] text-[#c62828] hover:bg-[#ffebee] transition-all duration-300 mt-4 border-t border-[#ece2d3] pt-6"
                >
                  <FiLogOut className="text-[16px]" /> Sign Out
                </button>
              </nav>
            </div>
          </div>

          {/* ================= CONTENT AREA ================= */}
          <div className="flex-1 w-full overflow-hidden">
            <AnimatePresence mode="wait">
              
              {/* TAB 1: PROFILE DETAILS */}
              {activeTab === "profile" && (
                <motion.div key="profile" variants={tabContentVariants} initial="hidden" animate="visible" exit="exit">
                  <div className="flex justify-between items-center border-b border-[#ece2d3] pb-4 mb-6">
                    <h2 className="text-[#140904] text-[24px] lg:text-[28px] font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>
                      Personal Information
                    </h2>
                    {!isEditing && (
                      <button 
                        onClick={() => setIsEditing(true)}
                        className="flex items-center gap-2 text-[#d4af37] text-[10px] md:text-[11px] uppercase tracking-[2px] font-bold hover:text-[#140904] transition-colors"
                      >
                        <FiEdit2 /> <span className="hidden sm:inline">Edit Profile</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 lg:gap-y-8 max-w-[800px]">
                    {/* First Name */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[#8c7a65] text-[11px] font-bold uppercase tracking-[1.5px]">First Name</label>
                      <input 
                        type="text" 
                        name="firstName"
                        value={profileData.firstName} 
                        onChange={handleInputChange}
                        readOnly={!isEditing}
                        className={`w-full outline-none text-[#140904] font-medium transition-all duration-300 ${
                          isEditing ? "border border-[#ece2d3] p-3 md:p-4 bg-[#fdfbf7] focus:border-[#d4af37]" : "bg-transparent border-transparent px-0 py-2 text-[15px] md:text-[16px]"
                        }`} 
                      />
                    </div>

                    {/* Last Name */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[#8c7a65] text-[11px] font-bold uppercase tracking-[1.5px]">Last Name</label>
                      <input 
                        type="text" 
                        name="lastName"
                        value={profileData.lastName} 
                        onChange={handleInputChange}
                        readOnly={!isEditing}
                        className={`w-full outline-none text-[#140904] font-medium transition-all duration-300 ${
                          isEditing ? "border border-[#ece2d3] p-3 md:p-4 bg-[#fdfbf7] focus:border-[#d4af37]" : "bg-transparent border-transparent px-0 py-2 text-[15px] md:text-[16px]"
                        }`} 
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2 md:col-span-2">
                      <label className="text-[#8c7a65] text-[11px] font-bold uppercase tracking-[1.5px]">Email Address</label>
                      <input 
                        type="email" 
                        name="email"
                        value={profileData.email} 
                        readOnly
                        className={`w-full outline-none text-[#8c7a65] transition-all duration-300 ${
                          isEditing ? "border border-[#ece2d3] p-3 md:p-4 bg-[#f3efe8] cursor-not-allowed" : "bg-transparent border-transparent px-0 py-2 text-[15px] md:text-[16px]"
                        }`} 
                      />
                      {isEditing && <span className="text-[10px] text-[#b59b6b] mt-1">To change your email, please contact support.</span>}
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-2 md:col-span-2">
                      <label className="text-[#8c7a65] text-[11px] font-bold uppercase tracking-[1.5px]">Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={profileData.phone} 
                        onChange={handleInputChange}
                        readOnly={!isEditing}
                        className={`w-full outline-none text-[#140904] font-medium transition-all duration-300 ${
                          isEditing ? "border border-[#ece2d3] p-3 md:p-4 bg-[#fdfbf7] focus:border-[#d4af37]" : "bg-transparent border-transparent px-0 py-2 text-[15px] md:text-[16px]"
                        }`} 
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <AnimatePresence>
                    {isEditing && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }} 
                        animate={{ opacity: 1, height: "auto" }} 
                        exit={{ opacity: 0, height: 0 }}
                        className="flex flex-col sm:flex-row gap-4 mt-8 md:mt-10 max-w-[800px] border-t border-[#ece2d3] pt-6 md:pt-8"
                      >
                        <button 
                          onClick={handleCancelEdit}
                          className="flex-1 border border-[#1b1208] text-[#1b1208] px-8 py-3.5 uppercase tracking-[3px] text-[11px] font-bold hover:bg-[#1b1208] hover:text-white transition duration-300"
                        >
                          Cancel
                        </button>
                        <button 
                          onClick={handleSaveProfile}
                          className="flex-1 bg-[#140904] text-white px-8 py-3.5 uppercase tracking-[3px] text-[11px] font-bold hover:bg-[#d4af37] hover:text-[#140904] transition duration-300 shadow-md"
                        >
                          Save Changes
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  {/* Mobile Sign out button */}
                  <div className="lg:hidden mt-12 border-t border-[#ece2d3] pt-6">
                    <button onClick={handleSignOut} className="flex items-center justify-center gap-2 w-full bg-[#fdfbf7] border border-[#ece2d3] text-[#c62828] py-4 text-[12px] uppercase tracking-[2px] font-bold hover:bg-[#ffebee]">
                      <FiLogOut className="text-[16px]" /> Sign Out
                    </button>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: ORDER HISTORY */}
              {activeTab === "orders" && (
                <motion.div key="orders" variants={tabContentVariants} initial="hidden" animate="visible" exit="exit">
                  <h2 className="text-[#140904] text-[24px] lg:text-[28px] font-bold mb-6 border-b border-[#ece2d3] pb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
                    Order History
                  </h2>
                  <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-col gap-4 lg:gap-6">
                    {orderHistory.map((order, i) => (
                      <motion.div variants={itemVariants} key={i} className="border border-[#ece2d3] bg-[#fdfbf7] p-5 lg:p-6 flex flex-col md:flex-row justify-between md:items-center gap-4 hover:shadow-md transition duration-300">
                        <div className="flex gap-4 items-start">
                          <div className={`p-3 rounded-full hidden sm:flex ${order.status === 'Delivered' ? 'bg-[#e8f5e9] text-[#2e7d32]' : 'bg-[#fff8e1] text-[#f57f17]'}`}>
                            {order.status === 'Delivered' ? <FiBox className="text-[20px]" /> : <FiTruck className="text-[20px]" />}
                          </div>
                          <div>
                            <p className="text-[#8c7a65] text-[10px] lg:text-[11px] font-bold uppercase tracking-[2px] mb-1">Order {order.id}</p>
                            <h4 className="text-[#140904] text-[16px] lg:text-[18px] font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>{order.date}</h4>
                            <p className="text-[#5c5041] text-[13px] lg:text-[14px] mt-1">{order.items} Items • {order.total}</p>
                          </div>
                        </div>
                        <div className="flex flex-row md:flex-col justify-between md:items-end items-center mt-2 md:mt-0">
                          <span className={`px-3 py-1 text-[9px] lg:text-[10px] font-bold uppercase tracking-[1px] ${order.status === 'Delivered' ? 'bg-[#e8f5e9] text-[#2e7d32]' : 'bg-[#fff8e1] text-[#c62828]'}`}>
                            {order.status}
                          </span>
                          <Link to="/track-order" className="text-[#140904] text-[11px] lg:text-[12px] font-bold uppercase tracking-[1px] border-b border-[#140904] hover:text-[#d4af37] hover:border-[#d4af37] transition">
                            View Details
                          </Link>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              )}

              {/* TAB 3: WISHLIST */}
              {activeTab === "wishlist" && (
                <motion.div key="wishlist" variants={tabContentVariants} initial="hidden" animate="visible" exit="exit">
                  <h2 className="text-[#140904] text-[24px] lg:text-[28px] font-bold mb-6 border-b border-[#ece2d3] pb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
                    My Wishlist
                  </h2>
                  {wishlistItems.length === 0 ? (
                    <div className="text-center py-20 bg-[#fdfbf7] border border-[#ece2d3]">
                      <FaRegHeart className="mx-auto text-[40px] text-[#d1c6b4] mb-4" />
                      <p className="text-[#8c7a65] text-[14px]">Your wishlist is currently empty.</p>
                      <Link to="/rings" className="inline-block mt-4 text-[#140904] border-b border-[#140904] text-[12px] uppercase tracking-[2px] font-bold">Start Shopping</Link>
                    </div>
                  ) : (
                    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
                      {wishlistItems.map((item, i) => (
                        <motion.div variants={itemVariants} key={i} className="group bg-white border border-[#ece2d3] overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-500 flex flex-col">
                          <div className="h-[240px] sm:h-[200px] overflow-hidden relative">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                            <button 
                              onClick={() => showToastMessage("Removed from Wishlist")}
                              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-[#d4af37] text-[16px] hover:bg-[#140904] hover:border-[#140904] transition-all duration-300 z-10 shadow-sm border border-[#d4af37]"
                              aria-label="Remove from wishlist"
                            >
                              <FaHeart />
                            </button>
                          </div>
                          <div className="p-4 flex flex-col flex-grow text-center items-center">
                            <h3 className="text-[#1b1208] text-[15px] lg:text-[16px] antialiased font-bold leading-tight" style={{ fontFamily: '"Playfair Display", serif' }}>{item.name}</h3>
                            <p className="text-[#c9a84c] text-[14px] lg:text-[15px] font-bold mt-2">{item.price}</p>
                            <button className="w-full h-[40px] bg-[#140904] text-white uppercase tracking-[2px] text-[10px] font-bold mt-4 hover:bg-[#d4af37] hover:text-[#140904] transition-all duration-300">
                              Add to Cart
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </Layout>
  );
}