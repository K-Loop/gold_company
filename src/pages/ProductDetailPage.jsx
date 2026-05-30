import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiCheckCircle, 
  FiTruck, 
  FiChevronLeft, 
  FiChevronRight, 
  FiShoppingBag,
  FiShield,
  FiX
} from "react-icons/fi";
import { FaStar, FaStarHalfAlt, FaRegHeart, FaHeart, FaRegStar } from "react-icons/fa";
import Layout from "../components/Layout";
import { getAllProducts, formatPrice } from "../services/productsService";

// --- FRAMER MOTION VARIANTS ---
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.4, ease: "easeInOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
};

const modalOverlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.3 } }
};

const modalContentVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 25 } },
  exit: { opacity: 0, y: 20, scale: 0.95, transition: { duration: 0.2 } }
};

// --- DEFAULT FALLBACK DATA ---
const defaultReviews = [
  { id: 1, author: "Priya S.", rating: 5, date: "October 12, 2025", text: "Absolutely stunning piece. The craftsmanship is flawless, and it catches the light beautifully." },
  { id: 2, author: "Neha M.", rating: 5, date: "September 28, 2025", text: "Bought this as a gift for my sister and she loves it. Fast delivery and premium packaging." },
  { id: 3, author: "Aisha R.", rating: 4, date: "September 15, 2025", text: "Very elegant design. The chain is slightly thinner than I expected, but it looks very delicate." }
];

const defaultDetails = [
  { label: "Material", value: "18K Gold-Plated Sterling Silver" },
  { label: "Weight", value: "2.5g" },
  { label: "Purity", value: "18K" },
  { label: "Hallmark", value: "Indian Hallmark" }
];

export default function ProductDetailPage() {
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");
  const [pincode, setPincode] = useState("");
  const [deliveryMessage, setDeliveryMessage] = useState("");
  const [isWishlisted, setIsWishlisted] = useState(false);
  
  // --- REVIEW MODAL STATES ---
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewName, setReviewName] = useState("");
  const [reviewText, setReviewText] = useState("");

  // Get product from service
  const allProducts = getAllProducts();
  const product = allProducts.find(p => p.tag === "BEST SELLER") || allProducts[0] || {
    id: "DEFAULT",
    name: "Premium Gold Jewelry",
    price: 29900,
    originalPrice: 59900,
    weight: 2.5,
    material: "18K Gold-Plated Sterling Silver",
    purity: "18K",
    discount: "50% OFF",
    rating: 4.8,
    reviews: 124,
    description: "Premium handcrafted jewelry with timeless elegance. Designed to capture the light and draw the eye, making it the perfect statement piece for any occasion.",
    details: defaultDetails,
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1599643478514-4a4e06d524d1?q=80&w=800&auto=format&fit=crop"
    ],
    customerReviews: defaultReviews
  };

  const productImages = product.images?.length > 0 ? product.images : ["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop"];
  const productDetails = product.details?.length > 0 ? product.details : defaultDetails;
  const productReviews = product.customerReviews?.length > 0 ? product.customerReviews : defaultReviews;

  // --- CAROUSEL STATE ---
  const [imgIndex, setImgIndex] = useState(0);

  const nextImg = () => setImgIndex((prev) => (prev === productImages.length - 1 ? 0 : prev + 1));
  const prevImg = () => setImgIndex((prev) => (prev === 0 ? productImages.length - 1 : prev - 1));

  // Get recommendations
  const recommendations = allProducts
    .filter(p => p.id !== product.id)
    .slice(0, 4)
    .map(p => ({ ...p, priceDisplay: formatPrice(p.price) }));

  useEffect(() => {
    window.scrollTo(0, 0); 
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Lock body scroll when review modal is open
  useEffect(() => {
    if (showReviewModal) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [showReviewModal]);

  const showToastMessage = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  };

  const handleWishlistToggle = () => {
    setIsWishlisted(!isWishlisted);
    showToastMessage(isWishlisted ? "Removed from Wishlist" : "Added to Wishlist");
  };

  const checkDelivery = () => {
    if (pincode.length === 6) {
      setDeliveryMessage("Delivery available by June 2nd. Free Shipping applied.");
    } else {
      setDeliveryMessage("Please enter a valid 6-digit pincode.");
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (reviewRating === 0) {
      showToastMessage("Please select a star rating");
      return;
    }
    // Simulate API submission
    setShowReviewModal(false);
    setReviewRating(0);
    setReviewName("");
    setReviewText("");
    showToastMessage("Review submitted! Pending moderation.");
  };

  // Helper to render stars based on rating number
  const renderStars = (rating) => {
    const stars = [];
    const safeRating = rating || 5; 
    for (let i = 1; i <= 5; i++) {
      if (i <= safeRating) stars.push(<FaStar key={i} className="text-[#d4af37]" />);
      else if (i === Math.ceil(safeRating) && !Number.isInteger(safeRating)) stars.push(<FaStarHalfAlt key={i} className="text-[#d4af37]" />);
      else stars.push(<FaRegStar key={i} className="text-[#d4af37]" />);
    }
    return stars;
  };

  return (
    <Layout>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* ================= TOAST NOTIFICATION ================= */}
      <div
        className={`fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-[99999] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          toast ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 pointer-events-none"
        }`}
      >
        <div className="bg-[#140904] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-[#2a1d13]">
          <FiCheckCircle className="text-[#d4af37] text-[18px]" />
          <p className="text-[13px] font-semibold antialiased" style={{ fontFamily: '"Montserrat", sans-serif' }}>{toast}</p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-12">
        
        {/* ================= BREADCRUMBS ================= */}
        <div className="flex items-center gap-2 text-[10px] tracking-[2px] uppercase text-[#8c7a65] mb-6 lg:mb-8 font-bold">
          <Link to="/" className="hover:text-[#d4af37] transition">Home</Link>
          <span>/</span>
          <Link to="/earrings" className="hover:text-[#d4af37] transition">Earrings</Link>
          <span>/</span>
          <span className="text-[#1b1208] truncate max-w-[150px] sm:max-w-none">{product.name}</span>
        </div>

        {loading ? (
          /* ================= SKELETON LOADER ================= */
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 animate-pulse">
            <div className="w-full lg:w-[55%] h-[400px] sm:h-[500px] lg:h-[600px] bg-[#f3eee6] rounded-sm"></div>
            <div className="w-full lg:w-[45%] flex flex-col gap-6 pt-4">
              <div className="h-4 bg-[#eaddc7] w-1/4 rounded"></div>
              <div className="h-10 bg-[#eaddc7] w-3/4 rounded"></div>
              <div className="h-6 bg-[#f3eee6] w-1/3 rounded"></div>
              <div className="h-12 bg-[#eaddc7] w-1/2 rounded mt-4"></div>
              <div className="h-32 bg-[#f3eee6] w-full rounded mt-4"></div>
            </div>
          </div>
        ) : (
          
          /* ================= MAIN PRODUCT AREA ================= */
          <motion.div 
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex flex-col relative w-full"
          >
            
            {/* --- TOP SECTION: IMAGES & PRODUCT INFO --- */}
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start w-full">
              
              {/* LEFT: IMAGE GALLERY */}
              <div className="w-full lg:w-[55%] flex flex-col gap-4 lg:sticky lg:top-[120px]">
                {/* Main Image Carousel */}
                <div className="w-full aspect-[4/5] sm:aspect-square lg:h-[600px] bg-[#fdfbf7] border border-[#ece2d3] relative group overflow-hidden rounded-sm">
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={imgIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      src={productImages[imgIndex]} 
                      alt={product.name} 
                      className="absolute inset-0 w-full h-full object-cover" 
                    />
                  </AnimatePresence>

                  {/* Hover Navigation Arrows */}
                  {productImages.length > 1 && (
                    <>
                      <button 
                        onClick={prevImg}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur text-[#140904] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#d4af37] shadow-md z-10"
                      >
                        <FiChevronLeft className="text-[22px] -ml-0.5" />
                      </button>
                      <button 
                        onClick={nextImg}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur text-[#140904] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#d4af37] shadow-md z-10"
                      >
                        <FiChevronRight className="text-[22px] -mr-0.5" />
                      </button>
                    </>
                  )}

                  {/* Wishlist Floating Button */}
                  <button 
                    onClick={handleWishlistToggle}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-[18px] border border-[#ece2d3] shadow-sm transition-colors z-10 hover:border-[#d4af37]"
                  >
                    {isWishlisted ? <FaHeart className="text-[#d4af37]" /> : <FaRegHeart className="text-[#8c7a65] hover:text-[#d4af37]" />}
                  </button>
                </div>

                {/* Thumbnails (Horizontal Scroll) */}
                {productImages.length > 1 && (
                  <div className="flex gap-3 overflow-x-auto hide-scrollbar py-1">
                    {productImages.map((img, i) => (
                      <button 
                        key={i} 
                        onClick={() => setImgIndex(i)}
                        className={`w-[70px] h-[70px] sm:w-[90px] sm:h-[90px] flex-shrink-0 border transition-all duration-300 rounded-sm overflow-hidden ${imgIndex === i ? 'border-[#d4af37] ring-1 ring-[#d4af37] shadow-sm opacity-100' : 'border-[#ece2d3] opacity-60 hover:opacity-100'}`}
                      >
                        <img src={img} alt={`Thumbnail ${i}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* RIGHT: PRODUCT DETAILS */}
              <div className="w-full lg:w-[45%] flex flex-col pt-2 md:pt-4">
                <motion.div variants={staggerContainer} initial="hidden" animate="show" className="flex flex-col">
                  
                  <motion.div variants={fadeUpItem} className="flex items-center gap-3 mb-3">
                    <p className="text-[#d4af37] text-[10px] md:text-[11px] tracking-[3px] md:tracking-[4px] uppercase font-bold">Ashok Exclusive</p>
                    <span className="w-1 h-1 bg-[#ece2d3] rounded-full"></span>
                    <p className="text-[#8c7a65] text-[10px] md:text-[11px] tracking-[2px] uppercase font-medium">{product.weight} • Solid Gold</p>
                  </motion.div>
                  
                  <motion.h1 variants={fadeUpItem} className="text-[28px] sm:text-[32px] md:text-[40px] text-[#1b1208] leading-tight mb-4 antialiased" style={{ fontFamily: '"Playfair Display", serif', fontWeight: 700 }}>
                    {product.name}
                  </motion.h1>

                  {/* Polished Reviews Summary */}
                  <motion.div variants={fadeUpItem} className="flex items-center gap-3 mb-6 border-b border-[#ece2d3] pb-6">
                    <div className="flex items-center gap-1 text-[14px]">
                      {renderStars(product.rating)}
                    </div>
                    <span className="text-[#1b1208] text-[13px] font-bold mt-0.5">
                      {product.rating || 5.0} <span className="text-[#8c7a65] font-normal underline decoration-[#ece2d3] underline-offset-4 ml-1">({product.reviews || 0} Reviews)</span>
                    </span>
                  </motion.div>

                  {/* Price Block */}
                  <motion.div variants={fadeUpItem} className="flex flex-wrap items-end gap-3 sm:gap-4 mb-8">
                    <span className="text-[28px] sm:text-[32px] font-bold text-[#1b1208] leading-none">{formatPrice(product.price)}</span>
                    <span className="text-[16px] sm:text-[18px] text-[#99876f] line-through mb-1">{formatPrice(product.originalPrice)}</span>
                    {product.discount && (
                      <span className="bg-[#fdfbf7] border border-[#d4af37] text-[#140b04] text-[10px] sm:text-[11px] font-bold px-3 py-1.5 rounded-sm mb-1 tracking-[1px]">
                        {product.discount}
                      </span>
                    )}
                  </motion.div>

                  {/* Delivery Checker */}
                  <motion.div variants={fadeUpItem} className="bg-[#fdfbf7] border border-[#ece2d3] p-5 sm:p-6 mb-8 rounded-sm shadow-sm">
                    <h4 className="text-[#1b1208] text-[12px] sm:text-[13px] font-bold uppercase tracking-[1px] mb-4 flex items-center gap-2">
                      <FiTruck className="text-[16px] text-[#d4af37]" />
                      Delivery Options
                    </h4>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="Enter Pincode" 
                        maxLength="6"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                        className="flex-1 border border-[#ece2d3] px-4 py-3 text-[13px] outline-none focus:border-[#d4af37] transition bg-white"
                      />
                      <button onClick={checkDelivery} className="bg-[#1b1208] text-white px-6 text-[11px] uppercase tracking-[1px] font-bold hover:bg-[#d4af37] hover:text-[#1b1208] transition shadow-md">
                        Check
                      </button>
                    </div>
                    {deliveryMessage && (
                      <p className={`mt-3 text-[12px] font-medium animate-fade-in flex items-center gap-1.5 ${pincode.length === 6 ? 'text-[#2e7d32]' : 'text-[#c62828]'}`}>
                        {pincode.length === 6 ? <FiCheckCircle className="text-[14px]" /> : <FiShield className="text-[14px]" />} 
                        {deliveryMessage}
                      </p>
                    )}
                  </motion.div>

                  {/* Actions */}
                  <motion.div variants={fadeUpItem} className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-10">
                    <button 
                      onClick={() => showToastMessage("Added to Bag")}
                      className="flex-1 h-[54px] border border-[#1b1208] bg-white text-[#1b1208] uppercase tracking-[3px] text-[11px] sm:text-[12px] font-bold hover:bg-[#1b1208] hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <FiShoppingBag className="text-[16px]" /> Add To Bag
                    </button>
                    <button 
                      onClick={() => window.location.href = "/checkout"}
                      className="flex-1 h-[54px] bg-[#d4af37] text-[#140b04] uppercase tracking-[3px] text-[11px] sm:text-[12px] font-bold hover:bg-[#c4a030] shadow-[0_4px_15px_rgba(212,175,55,0.3)] transition-all duration-300"
                    >
                      Buy It Now
                    </button>
                  </motion.div>

                  {/* Description & Details Accordion */}
                  <motion.div variants={fadeUpItem} className="border-t border-[#ece2d3]">
                    <div className="py-6">
                      <h4 className="text-[#1b1208] text-[12px] sm:text-[13px] font-bold uppercase tracking-[2px] mb-3">Description</h4>
                      <p className="text-[#7a6f62] text-[13px] sm:text-[14px] leading-relaxed antialiased">
                        {product.description || "Premium handcrafted jewelry."}
                      </p>
                    </div>
                    <div className="border-t border-[#ece2d3] py-6">
                      <h4 className="text-[#1b1208] text-[12px] sm:text-[13px] font-bold uppercase tracking-[2px] mb-4">Product Details</h4>
                      <ul className="space-y-3">
                        {productDetails.map((detail, idx) => (
                          <li key={idx} className="flex justify-between text-[13px] sm:text-[14px]">
                            <span className="text-[#8c7a65]">{detail.label}</span>
                            <span className="text-[#1b1208] font-medium text-right ml-4">{detail.value}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>

                </motion.div>
              </div>
            </div>

            {/* --- BOTTOM SECTION: FULL WIDTH REVIEWS --- */}
            <motion.div 
              variants={fadeUpItem} 
              className="w-full mt-16 lg:mt-24 pt-12 lg:pt-16 border-t border-[#ece2d3]"
            >
              <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
                
                {/* Left Column: Review Summary & Button */}
                <div className="w-full lg:w-1/3 lg:sticky lg:top-[120px] h-fit">
                  <h4 className="text-[#1b1208] text-[24px] sm:text-[28px] font-bold mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
                    Customer Reviews
                  </h4>
                  
                  <div className="flex items-end gap-3 mb-6">
                    <span className="text-[40px] font-bold text-[#1b1208] leading-none">{product.rating || 5.0}</span>
                    <div className="flex flex-col mb-1">
                      <div className="flex items-center gap-1 text-[16px] mb-1">
                        {renderStars(product.rating)}
                      </div>
                      <span className="text-[#8c7a65] text-[12px] font-medium">Based on {product.reviews || 0} reviews</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setShowReviewModal(true)}
                    className="w-full sm:w-auto h-[48px] px-8 border border-[#1b1208] text-[#1b1208] text-[11px] uppercase tracking-[2px] font-bold hover:bg-[#1b1208] hover:text-white transition-colors duration-300"
                  >
                    Write a Review
                  </button>
                </div>

                {/* Right Column: Review Cards */}
                <div className="w-full lg:w-2/3 flex flex-col gap-6">
                  {productReviews.map((review) => (
                    <div key={review.id} className="bg-[#fdfbf7] p-6 sm:p-8 border border-[#ece2d3] rounded-sm transition hover:shadow-md">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-[#1b1208] text-[#d4af37] flex items-center justify-center font-bold text-[14px] shadow-sm">
                            {review.author.charAt(0)}
                          </div>
                          <div>
                            <p className="text-[#1b1208] text-[14px] font-bold">{review.author}</p>
                            <div className="flex gap-1 mt-1 text-[11px]">
                              {renderStars(review.rating)}
                            </div>
                          </div>
                        </div>
                        <span className="text-[#a08d74] text-[12px] font-medium tracking-wide">{review.date}</span>
                      </div>
                      <p className="text-[#5c5041] text-[14px] leading-relaxed antialiased pl-0 sm:pl-[56px]">
                        "{review.text}"
                      </p>
                    </div>
                  ))}
                </div>

              </div>
            </motion.div>

          </motion.div>
        )}
      </div>

      {/* ================= RECOMMENDATIONS SECTION ================= */}
      {!loading && (
        <div className="bg-[#fdfbf7] border-t border-[#ece2d3] py-16 lg:py-20">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
            <h2 className="text-[#1b1208] text-[24px] sm:text-[28px] text-center mb-10" style={{ fontFamily: '"Playfair Display", serif', fontWeight: 700 }}>
              You May Also Like
            </h2>
            
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
            >
              {recommendations.map((item, i) => (
                <motion.div variants={fadeUpItem} key={i} className="group cursor-pointer bg-white border border-[#ece2d3] hover:shadow-lg transition-all duration-300 pb-4">
                  <div className="aspect-[4/5] sm:h-[280px] overflow-hidden mb-4 relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover transition duration-700 group-hover:scale-105" />
                    <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur px-4 sm:px-6 py-2.5 text-[9px] sm:text-[10px] uppercase tracking-[2px] font-bold text-[#1b1208] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 shadow-sm border border-[#ece2d3]">
                      Quick Add
                    </button>
                  </div>
                  <div className="px-4">
                    <h4 className="text-[#1b1208] text-[13px] sm:text-[14px] font-bold text-center mb-1 truncate" style={{ fontFamily: '"Playfair Display", serif' }}>{item.name}</h4>
                    <p className="text-[#c9a84c] text-[12px] sm:text-[13px] font-bold text-center">{item.priceDisplay}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      )}

      {/* ================= WRITE A REVIEW MODAL ================= */}
      <AnimatePresence>
        {showReviewModal && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center px-4 sm:px-0">
            
            {/* Dark Overlay - explicitly forced to z-0 */}
            <motion.div 
              variants={modalOverlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setShowReviewModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm z-0"
            />

            {/* Modal Content - explicitly forced to z-50 to stay above the blur */}
            <motion.div 
              variants={modalContentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative w-full max-w-[500px] bg-white border border-[#ece2d3] shadow-2xl overflow-hidden z-50"
            >
              {/* Header */}
              <div className="bg-[#fdfbf7] border-b border-[#ece2d3] p-5 flex justify-between items-center">
                <h3 className="text-[#140904] text-[18px] font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>
                  Write a Review
                </h3>
                <button 
                  onClick={() => setShowReviewModal(false)}
                  className="text-[#a08d74] hover:text-[#140904] transition p-1"
                >
                  <FiX className="text-[20px]" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleReviewSubmit} className="p-6">
                
                {/* Star Rating Selector */}
                <div className="mb-6 flex flex-col items-center">
                  <p className="text-[#8c7a65] text-[11px] uppercase tracking-[1px] font-bold mb-3">Overall Rating</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setReviewRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="text-[28px] focus:outline-none transition-transform hover:scale-110"
                      >
                        {star <= (hoverRating || reviewRating) ? (
                          <FaStar className="text-[#d4af37]" />
                        ) : (
                          <FaRegStar className="text-[#d1c6b4] hover:text-[#d4af37]" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name Input */}
                <div className="mb-5 relative z-50">
                  <label className="block text-[#1b1208] text-[11px] uppercase tracking-[1px] font-bold mb-2">Your Name</label>
                  <input 
                    type="text" 
                    required
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="Enter your name" 
                    className="w-full h-[46px] border border-[#ece2d3] bg-[#fdfbf7] px-4 text-[13px] outline-none focus:border-[#d4af37] transition-colors relative z-50"
                  />
                </div>

                {/* Review Text */}
                <div className="mb-8 relative z-50">
                  <label className="block text-[#1b1208] text-[11px] uppercase tracking-[1px] font-bold mb-2">Your Review</label>
                  <textarea 
                    required
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="What did you love about this piece?" 
                    rows="4"
                    className="w-full border border-[#ece2d3] bg-[#fdfbf7] p-4 text-[13px] outline-none focus:border-[#d4af37] transition-colors resize-none relative z-50"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit" 
                  className="w-full bg-[#140904] text-white h-[50px] uppercase tracking-[3px] text-[12px] font-bold hover:bg-[#d4af37] hover:text-[#140904] transition-colors shadow-md relative z-50"
                >
                  Submit Review
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </Layout>
  );
}