import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiFilter, FiX, FiSearch } from "react-icons/fi"; 
import Layout from "../components/Layout";
import FilterSidebar from "../components/FilterSidebar";
import QuickViewModal from "../components/QuickViewModal";
import ProductCardSkeleton from "../components/ProductCardSkeleton";
import { pendantsProducts, formatPrice } from "../services/productsService";

// --- NEW FRAMER MOTION VARIANTS (Soft Blur & Scale-In) ---
const pageTransition = {
  initial: { opacity: 0, filter: "blur(8px)" },
  animate: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.7, ease: "easeOut" } },
  exit: { opacity: 0, filter: "blur(4px)", transition: { duration: 0.4, ease: "easeIn" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

// Mobile Filter Drawer Animation
const filterDrawerVariants = {
  hidden: { x: "-100%", transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  visible: { x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { x: "-100%", transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
};

export default function PendantsPage() {
  // --- STATES ---
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);
  const [toast, setToast] = useState("");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // --- REFS ---
  const productSectionRef = useRef(null);

  // --- LIFECYCLE ---
  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1400);
    return () => clearTimeout(timer);
  }, []);

  // --- AUTO SCROLL EFFECT ---
  useEffect(() => {
    const scrollTimer = setTimeout(() => {
      if (productSectionRef.current) {
        productSectionRef.current.scrollIntoView({ 
          behavior: "smooth", 
          block: "start" 
        });
      }
    }, 2000); // Auto-scrolls after 2 seconds
    return () => clearTimeout(scrollTimer);
  }, []);

  // --- LOCK BODY SCROLL ---
  useEffect(() => {
    if (showMobileFilters) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [showMobileFilters]);

  // --- HANDLERS ---
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast("");
    }, 2500);
  };

  return (
    <Layout>
      <style>{`
        h1, h2, h3, p, span, div, section { caret-color: transparent; }
        input, textarea, select { caret-color: auto; }
        
        /* Hides duplicate floating button from FilterSidebar */
        .sidebar-wrapper button[class*="fixed"],
        .sidebar-wrapper div[class*="fixed"] {
            display: none !important;
        }
      `}</style>

      {/* Root Motion Wrapper */}
      <motion.div
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
        className="w-full"
      >
        {/* ================= TOAST NOTIFICATION ================= */}
        <div
          className={`fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-[9999] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            toast ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 pointer-events-none"
          }`}
        >
          <div className="bg-[#140904] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 min-w-[230px] border border-[#2a1d13]">
            <span className="text-[#d4af37] text-[18px]">
              {toast.includes("Wishlist") ? "♥" : "🛒"}
            </span>
            <p className="text-[13px] font-semibold antialiased" style={{ fontFamily: '"Montserrat", sans-serif' }}>
              {toast}
            </p>
          </div>
        </div>

        {/* ================= MOBILE FILTER DRAWER ================= */}
        <AnimatePresence>
          {showMobileFilters && (
            <>
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setShowMobileFilters(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998] lg:hidden"
                style={{ touchAction: "none" }}
              />
              
              {/* Drawer Container */}
              <motion.div
                variants={filterDrawerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed inset-y-0 left-0 h-full w-[85%] max-w-[360px] bg-[#f8f6f2] z-[9999] shadow-[20px_0_40px_rgba(0,0,0,0.2)] lg:hidden flex flex-col"
              >
                <div className="h-[70px] border-b border-[#ece2d3] flex items-center justify-between px-5 bg-white shrink-0">
                  <h2 className="text-[22px] font-bold text-[#140904]" style={{ fontFamily: '"Playfair Display", serif' }}>
                    Filters
                  </h2>
                  <button 
                    onClick={() => setShowMobileFilters(false)} 
                    className="text-[#a08d74] hover:text-[#140904] transition-colors p-2"
                  >
                    <FiX className="text-[26px]" />
                  </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-5 bg-[#f8f6f2] sidebar-wrapper">
                  <div className="w-full h-full min-h-[50vh]">
                    <FilterSidebar />
                  </div>
                </div>
                
                <div className="p-4 bg-white border-t border-[#ece2d3] shrink-0 pb-[calc(1rem+env(safe-area-inset-bottom))]">
                   <button 
                     onClick={() => setShowMobileFilters(false)} 
                     className="w-full bg-[#140904] text-white h-[50px] uppercase tracking-[3px] text-[11px] font-bold hover:bg-[#d4af37] hover:text-[#140904] transition-colors shadow-lg"
                   >
                     Show Results
                   </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* ================= PAGE HERO ================= */}
        <section className="bg-[#140904] text-white py-20 md:py-24 px-4 sm:px-6 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:32px_32px]" />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="relative z-10"
          >
            <div className="w-[56px] h-[56px] md:w-[64px] md:h-[64px] mx-auto rounded-full bg-gradient-to-br from-[#d4af37] to-[#f3d37a] flex items-center justify-center shadow-[0_0_40px_rgba(212,175,55,0.25)] mb-6 md:mb-7">
              <span className="text-[#140904] text-[24px] md:text-[28px] mt-1">✦</span>
            </div>
            <h1 className="text-[38px] md:text-[58px] text-white antialiased font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>
              Pendants
            </h1>
            <p className="text-[#b89d62] text-[12px] md:text-[14px] tracking-[2px] md:tracking-[3px] uppercase mt-3 md:mt-4 antialiased px-4">
              Customised name pendants crafted with love
            </p>
          </motion.div>
        </section>

        {/* ================= MAIN CONTENT ================= */}
        <section 
          ref={productSectionRef} 
          className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 flex flex-col lg:flex-row gap-8 lg:gap-10"
        >
          {/* DESKTOP SIDEBAR */}
          <div className="hidden lg:block w-full lg:w-1/4 xl:w-1/5 shrink-0 sidebar-wrapper">
            <FilterSidebar />
          </div>

          <div className="flex-1 w-full">
            
            {/* TOOLBAR */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-5 mb-8 lg:mb-10 w-full"
            >
              <p className="text-[13px] text-[#7f6d58] tracking-wide antialiased whitespace-nowrap">
                Showing {pendantsProducts.length} luxury pendants
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full md:w-auto">
                
                {/* Mobile Filter & Sort Container */}
                <div className="flex gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => setShowMobileFilters(true)}
                    className="lg:hidden h-[44px] px-5 bg-[#140904] text-white text-[11px] uppercase tracking-[2px] font-bold flex items-center justify-center gap-2 hover:bg-[#d4af37] hover:text-[#140904] transition flex-1 sm:flex-none border border-[#140904]"
                  >
                    <FiFilter className="text-[14px]" /> Filters
                  </button>

                  <div className="relative flex-1 sm:flex-none sm:w-auto">
                    <select className="appearance-none w-full h-[44px] border border-[#ece2d3] bg-white pl-4 pr-10 text-[13px] text-[#4a3f35] outline-none cursor-pointer hover:border-[#d4af37] transition antialiased shadow-sm focus:border-[#d4af37]">
                      <option>Featured</option>
                      <option>Price: Low to High</option>
                      <option>Price: High to Low</option>
                      <option>Newest First</option>
                      <option>Best Selling</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#a08d74]">
                      ▼
                    </div>
                  </div>
                </div>

                {/* Search Bar with React Icon */}
                <div className="flex h-[44px] border border-[#ece2d3] bg-white overflow-hidden shadow-sm w-full sm:w-auto">
                  <input
                    type="text"
                    placeholder="Search pendants..."
                    className="px-4 text-[13px] w-full sm:w-[180px] md:w-[220px] outline-none text-[#1b1208] antialiased"
                  />
                  <button className="w-[48px] min-w-[48px] bg-[#140904] text-[#d4af37] flex items-center justify-center hover:bg-[#2a1d13] transition shrink-0">
                    <FiSearch className="text-[16px]" />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* PRODUCT GRID */}
            <div className="w-full">
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <ProductCardSkeleton key={i} />
                  ))}
                </div>
              ) : (
                <motion.div 
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.1 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
                >
                  {pendantsProducts.map((item, i) => (
                    <motion.div
                      variants={itemVariants}
                      key={i}
                      className="group bg-white border border-[#ece2d3] overflow-hidden hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(20,9,4,0.08)] transition-all duration-500 flex flex-col w-full h-full"
                    >
                      {/* IMAGE CONTAINER */}
                      <div
                        onClick={() => setSelectedProduct(item)}
                        className="h-[300px] sm:h-[220px] md:h-[240px] overflow-hidden relative cursor-pointer bg-[#fcfbf9]"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                        />
                        
                        {item.tag && (
                          <div className="absolute top-3 left-3 bg-[#140904] text-[#d4af37] text-[9px] tracking-[3px] px-3 py-1.5 uppercase font-bold z-10">
                            {item.tag}
                          </div>
                        )}
                        
                        <button
                          onClick={(e) => {
                            e.stopPropagation(); 
                            if (wishlist.includes(i)) {
                              setWishlist((prev) => prev.filter((id) => id !== i));
                              showToast("Removed from Wishlist");
                            } else {
                              setWishlist((prev) => [...prev, i]);
                              showToast("Added to Wishlist");
                            }
                          }}
                          className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur border flex items-center justify-center transition-all duration-300 z-10 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 text-[20px] ${
                            wishlist.includes(i)
                              ? "text-[#d4af37] border-[#d4af37]"
                              : "text-[#8c7a65] border-[#ece2d3] hover:text-[#d4af37] hover:border-[#d4af37]"
                          }`}
                        >
                          {wishlist.includes(i) ? "♥" : "♡"}
                        </button>
                      </div>

                      {/* PRODUCT DETAILS */}
                      <div className="p-4 sm:p-5 flex flex-col flex-grow">
                        <h3 className="text-[#1b1208] text-[18px] sm:text-[19px] antialiased font-bold leading-tight" style={{ fontFamily: '"Playfair Display", serif' }}>
                          {item.name}
                        </h3>
                        
                        <p className="text-[#8c7a65] text-[10px] uppercase tracking-[1.5px] mt-2 font-medium antialiased">
                          {item.weight}g • {item.material}
                        </p>

                        <div className="flex items-center gap-2 mt-3 flex-grow flex-wrap">
                          <p className="text-[#c9a84c] text-[16px] font-bold antialiased">{formatPrice(item.price)}</p>
                          <p className="line-through text-[#99876f] text-[12px] antialiased">{formatPrice(item.originalPrice)}</p>
                          <span className="bg-[#f3e7cb] text-[#140904] text-[8px] font-bold px-2 py-1 ml-auto tracking-[1px] whitespace-nowrap">
                            {item.discount}
                          </span>
                        </div>
                        
                        <Link 
                          to={`/product/pendant-${i + 1}`} 
                          className="w-full h-[46px] sm:h-[44px] bg-[#140904] text-white flex items-center justify-center uppercase tracking-[3px] text-[11px] font-bold mt-5 hover:bg-[#d4af37] hover:text-[#140904] transition-all duration-300"
                        >
                          View More
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </section>

        {/* ================= QUICK VIEW MODAL ================= */}
        <QuickViewModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(p) => {
            showToast("Added To Cart");
            setSelectedProduct(null); 
          }}
        />

      </motion.div>
    </Layout>
  );
}