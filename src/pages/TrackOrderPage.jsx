import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiArrowLeft } from "react-icons/fi";
import Layout from "../components/Layout";

// --- FRAMER MOTION VARIANTS ---
const pageVariants = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -15, transition: { duration: 0.4, ease: "easeInOut" } }
};

const fadeVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3, ease: "easeInOut" } }
};

export default function TrackOrderPage() {
  const [isTracked, setIsTracked] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");

  // --- REF FOR AUTO-SCROLL ---
  const mainContentRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // --- AUTO SCROLL EFFECT ---
  useEffect(() => {
    const scrollTimer = setTimeout(() => {
      if (mainContentRef.current) {
        mainContentRef.current.scrollIntoView({ 
          behavior: "smooth", 
          block: "start" 
        });
      }
    }, 2000); // Auto-scrolls after 2 seconds
    return () => clearTimeout(scrollTimer);
  }, []);

  const handleTrack = (e) => {
    e.preventDefault();
    if (orderId && email) {
      setIsSearching(true);
      // Simulate API call
      setTimeout(() => {
        setIsSearching(false);
        setIsTracked(true);
      }, 1200);
    }
  };

  const handleReset = () => {
    setIsTracked(false);
    setOrderId("");
    // Keep email populated for convenience
  };

  return (
    <Layout>
      <style>{`
        h1, h2, h3, p, span, div, section { caret-color: transparent; }
        input { caret-color: auto; }
      `}</style>

      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="w-full"
      >
        {/* ================= PAGE HERO ================= */}
        <div className="bg-[#140904] text-white py-16 md:py-20 px-6 text-center relative overflow-hidden">
          <div 
            className="absolute inset-0 opacity-[0.03]" 
            style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23C9A84C\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}
          ></div>
          
          <div className="relative z-10">
            <div className="w-[50px] h-[50px] md:w-[60px] md:h-[60px] mx-auto bg-gradient-to-br from-[#d4af37] to-[#e7c55c] rounded-full flex items-center justify-center mb-5 md:mb-6 shadow-[0_0_30px_rgba(212,175,55,0.2)] text-[#140904]">
              <FiSearch className="text-[20px] md:text-[24px]" />
            </div>
            <h1 className="text-[36px] md:text-[52px] font-bold mb-3 leading-tight" style={{ fontFamily: '"Playfair Display", serif' }}>
              Track Your Order
            </h1>
            <p className="text-[#a08d74] text-[13px] md:text-[15px] font-light tracking-wide px-4">
              Follow the journey of your bespoke piece
            </p>
          </div>
        </div>

        {/* ================= MAIN CONTENT ================= */}
        <div 
          ref={mainContentRef} 
          className="bg-[#f8f6f2] min-h-[500px] py-12 md:py-16 px-4 sm:px-6 flex justify-center items-start"
        >
          <div className="w-full max-w-[640px] bg-white border border-[#ece2d3] shadow-sm overflow-hidden">
            
            <AnimatePresence mode="wait">
              {/* ----- STATE 1: TRACKING FORM ----- */}
              {!isTracked ? (
                <motion.div 
                  key="form"
                  variants={fadeVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="p-6 sm:p-8 md:p-12"
                >
                  <h2 className="text-[#1b1208] text-[22px] md:text-[24px] font-bold mb-2 text-center" style={{ fontFamily: '"Playfair Display", serif' }}>
                    Order Details
                  </h2>
                  <p className="text-[#8c7a65] text-[12px] md:text-[13px] text-center mb-8 px-2">
                    Enter your Order ID and Email Address to see your current status.
                  </p>

                  <form onSubmit={handleTrack} className="flex flex-col gap-5 md:gap-6">
                    <div>
                      <label className="block text-[10px] md:text-[11px] tracking-[2px] uppercase font-bold text-[#1b1208] mb-2">
                        Order ID
                      </label>
                      <input 
                        type="text" 
                        required
                        value={orderId}
                        onChange={(e) => setOrderId(e.target.value)}
                        placeholder="e.g. ASH-10294" 
                        className="w-full p-3 md:p-4 border border-[#ece2d3] bg-[#fdfbf7] text-[13px] md:text-[14px] outline-none focus:border-[#d4af37] transition font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] md:text-[11px] tracking-[2px] uppercase font-bold text-[#1b1208] mb-2">
                        Email Address
                      </label>
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email" 
                        className="w-full p-3 md:p-4 border border-[#ece2d3] bg-[#fdfbf7] text-[13px] md:text-[14px] outline-none focus:border-[#d4af37] transition font-sans"
                      />
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSearching}
                      className="w-full bg-[#140904] text-white h-[50px] md:h-[54px] mt-2 text-[11px] md:text-[12px] tracking-[3px] uppercase font-bold hover:bg-[#d4af37] hover:text-[#140904] transition duration-300 disabled:opacity-70 flex items-center justify-center gap-2"
                    >
                      {isSearching ? "Locating Order..." : "Track Status"}
                    </button>
                  </form>
                </motion.div>
              ) : (

              /* ----- STATE 2: TRACKING RESULT ----- */
                <motion.div 
                  key="result"
                  variants={fadeVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {/* Header */}
                  <div className="bg-[#140904] text-white p-5 sm:p-6 md:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
                    <div>
                      <p className="text-[#d4af37] text-[10px] tracking-[2px] uppercase font-bold mb-1">
                        Order {orderId.toUpperCase() || "ASH-10294"}
                      </p>
                      <h3 className="text-[20px] md:text-[22px] font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>
                        Arriving in 2-3 Days
                      </h3>
                    </div>
                    <button 
                      onClick={handleReset}
                      className="text-[#a08d74] hover:text-white text-[11px] md:text-[12px] uppercase tracking-[1px] transition flex items-center gap-2"
                    >
                      <FiArrowLeft /> Track Another
                    </button>
                  </div>

                  {/* Product Preview */}
                  <div className="p-5 sm:p-6 md:p-8 border-b border-[#ece2d3] flex gap-4 md:gap-5 items-center bg-[#fdfbf7]">
                    <div className="w-[70px] h-[70px] md:w-[80px] md:h-[80px] border border-[#ece2d3] bg-white p-2 shrink-0">
                      <img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=200&auto=format&fit=crop" alt="Product" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="text-[#1b1208] text-[15px] md:text-[16px] font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>
                        Cursive Name Necklace
                      </h4>
                      <p className="text-[#8c7a65] text-[12px] md:text-[13px] mt-1">18k Gold Plated • Qty: 1</p>
                      <p className="text-[#d4af37] font-bold text-[13px] md:text-[14px] mt-1">₹299</p>
                    </div>
                  </div>

                  {/* Timeline Stepper */}
                  <div className="p-6 sm:p-8 md:p-10 pl-10 sm:pl-12 md:pl-16">
                    <div className="relative border-l border-[#ece2d3] ml-3 space-y-8 md:space-y-10 pb-4">
                      
                      {/* Step 1: Placed */}
                      <div className="relative">
                        <div className="absolute -left-[19px] top-1 w-[9px] h-[9px] rounded-full bg-[#d4af37] ring-4 ring-white"></div>
                        <div className="pl-6 md:pl-8">
                          <h4 className="text-[#1b1208] text-[13px] md:text-[14px] font-bold uppercase tracking-[1px]">Order Confirmed</h4>
                          <p className="text-[#8c7a65] text-[11px] md:text-[12px] mt-1">May 24, 2026 • 10:30 AM</p>
                        </div>
                      </div>

                      {/* Step 2: Crafting */}
                      <div className="relative">
                        <div className="absolute -left-[19px] top-1 w-[9px] h-[9px] rounded-full bg-[#d4af37] ring-4 ring-white"></div>
                        <div className="pl-6 md:pl-8">
                          <h4 className="text-[#1b1208] text-[13px] md:text-[14px] font-bold uppercase tracking-[1px]">Artisan Crafting</h4>
                          <p className="text-[#8c7a65] text-[11px] md:text-[12px] mt-1">May 25, 2026 • Customizing your piece</p>
                        </div>
                      </div>

                      {/* Step 3: Shipped (Current Active Step) */}
                      <div className="relative">
                        {/* Pulsing ring for active state */}
                        <div className="absolute -left-[23px] top-0 w-[17px] h-[17px] rounded-full bg-[#d4af37]/20 animate-ping"></div>
                        <div className="absolute -left-[19px] top-1 w-[9px] h-[9px] rounded-full bg-[#d4af37] ring-4 ring-white"></div>
                        <div className="pl-6 md:pl-8">
                          <h4 className="text-[#d4af37] text-[14px] md:text-[15px] font-bold uppercase tracking-[1px]">Shipped</h4>
                          <p className="text-[#1b1208] text-[11px] md:text-[12px] font-medium mt-1">May 28, 2026 • In transit via BlueDart</p>
                          <p className="text-[#8c7a65] text-[11px] md:text-[12px] mt-1 tracking-wide">Tracking #: BD982736451</p>
                        </div>
                      </div>

                      {/* Step 4: Delivered (Pending) */}
                      <div className="relative">
                        <div className="absolute -left-[19px] top-1 w-[9px] h-[9px] rounded-full bg-[#e9dfcf] ring-4 ring-white"></div>
                        <div className="pl-6 md:pl-8 opacity-50">
                          <h4 className="text-[#1b1208] text-[13px] md:text-[14px] font-bold uppercase tracking-[1px]">Out for Delivery</h4>
                          <p className="text-[#8c7a65] text-[11px] md:text-[12px] mt-1">Pending</p>
                        </div>
                      </div>

                    </div>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
            
          </div>
        </div>
      </motion.div>
    </Layout>
  );
}