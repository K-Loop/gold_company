import { useEffect, useState, useRef } from "react";
import { 
  FiPackage, 
  FiTruck, 
  FiRepeat, 
  FiShield, 
  FiMessageSquare,
  FiChevronLeft,
  FiChevronRight
} from "react-icons/fi";
import { PiStarFourFill } from "react-icons/pi";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "../components/Layout"; 
import { getAllProducts, formatPrice } from "../services/productsService";

// --- Framer Motion Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

export default function HomePage() {
  const [animate, setAnimate] = useState(false);
  const [showPage, setShowPage] = useState(false);
  const [hideIntro, setHideIntro] = useState(false);
  
  // Carousel State
  const [currentImg, setCurrentImg] = useState(0);
  
  // Section Ref for Smooth Scrolling
  const categoriesRef = useRef(null);

  const heroImages = [
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1599643478514-4a4e06d524d1?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop"
  ];

  // Intro Animation Timer
  useEffect(() => {
    const t1 = setTimeout(() => setAnimate(true), 400);
    const t2 = setTimeout(() => setShowPage(true), 2200);
    const t3 = setTimeout(() => setHideIntro(true), 4300);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  // Carousel Auto-Play Timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentImg((prev) => (prev + 1) % heroImages.length);
    }, 4000); // Changes image every 4 seconds
    return () => clearTimeout(timer);
  }, [currentImg, heroImages.length]); // Re-runs on currentImg change to reset timer after manual click

  const nextImg = () => setCurrentImg((prev) => (prev + 1) % heroImages.length);
  const prevImg = () => setCurrentImg((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  const scrollToCategories = () => {
    categoriesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const allProducts = getAllProducts();
  const featuredProducts = allProducts.filter(p => p.tag && ['BEST SELLER', 'NEW', 'TRENDING', 'POPULAR'].includes(p.tag)).slice(0, 4);

  const categories = [
    { name: "Rings", path: "/rings", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop", count: "24 Products" },
    { name: "Earrings", path: "/earrings", image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=800&auto=format&fit=crop", count: "18 Products" },
    { name: "Pendants", path: "/pendants", image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=800&auto=format&fit=crop", count: "32 Products" },
    { name: "Chains", path: "/chains", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=800&auto=format&fit=crop", count: "15 Products" },
  ];

  return (
    <Layout>
      <style>{`
        h1, h2, h3, p, span, div, section { caret-color: transparent; }
        input, textarea { caret-color: auto; }
      `}</style>

      {/* ================= MAIN HOMEPAGE CONTENT ================= */}
      <div
        className={`transition-all duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          showPage ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"
        }`}
      >
        {/* HERO SECTION */}
        <section className="bg-[#140904] text-white overflow-hidden">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-[1400px] mx-auto flex flex-col lg:grid lg:grid-cols-2 min-h-[440px] md:min-h-[500px]"
          >
            
            {/* Left Content */}
            <div className="flex flex-col justify-center px-6 sm:px-8 lg:px-12 py-16 lg:py-10 text-center lg:text-left">
              <motion.p variants={fadeInUp} className="text-[#d4af37] tracking-[4px] lg:tracking-[6px] uppercase text-[10px] mb-4" style={{ fontFamily: '"Montserrat", sans-serif' }}>
                New Collection {new Date().getFullYear()}
              </motion.p>

              <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl md:text-[48px] leading-[1.2] font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>
                Crafted for <span className="text-[#d4af37] italic font-normal">Every</span><br className="hidden md:block" /> Story You Tell
              </motion.h1>

              <motion.p variants={fadeInUp} className="text-[#b8a993] text-[13px] md:text-[14px] mt-4 lg:mt-5 leading-[24px] lg:leading-[26px] max-w-[500px] mx-auto lg:mx-0">
                Personalised name jewellery in 18k gold-plated sterling silver.<br className="hidden md:block" /> Wear your name, wear your love.
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mt-8 w-full sm:w-auto">
                <button 
                  onClick={scrollToCategories}
                  className="w-full sm:w-auto bg-[#d4af37] text-black h-[48px] sm:h-[44px] px-8 uppercase tracking-[3px] text-[10px] font-bold hover:bg-[#e7c55c] transition"
                >
                  Shop Now
                </button>
                <Link to="/rings" className="w-full sm:w-auto border border-[#5c4724] text-white h-[48px] sm:h-[44px] px-8 uppercase tracking-[3px] text-[10px] font-bold hover:bg-white hover:text-black transition flex items-center justify-center">
                  Explore Rings
                </Link>
              </motion.div>
            </div>

            {/* Right Image Carousel */}
            <motion.div variants={scaleIn} className="flex items-center justify-center p-6 sm:p-8 lg:p-8">
              <div className="relative w-full max-w-[450px] aspect-[4/5] overflow-hidden rounded-sm group bg-[#1a110a]">
                
                <AnimatePresence>
                  <motion.img
                    key={currentImg}
                    src={heroImages[currentImg]}
                    alt={`Featured Jewelry ${currentImg + 1}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Left Arrow */}
                <button 
                  onClick={prevImg} 
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-sm border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#d4af37] hover:border-[#d4af37] hover:text-[#140904] z-20"
                  aria-label="Previous image"
                >
                  <FiChevronLeft className="text-[20px] mr-0.5" />
                </button>

                {/* Right Arrow */}
                <button 
                  onClick={nextImg} 
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-sm border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#d4af37] hover:border-[#d4af37] hover:text-[#140904] z-20"
                  aria-label="Next image"
                >
                  <FiChevronRight className="text-[20px] ml-0.5" />
                </button>

                {/* Carousel Indicators (Dots) */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                  {heroImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImg(idx)}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        currentImg === idx ? "w-6 bg-[#d4af37]" : "w-1.5 bg-white/50 hover:bg-white"
                      }`}
                      aria-label={`Go to image ${idx + 1}`}
                    />
                  ))}
                </div>

              </div>
            </motion.div>
            
          </motion.div>
        </section>

        {/* FEATURES */}
        <section className="bg-[#f8f6f2] border-y border-[#e9dfcf]">
          <div className="max-w-[1500px] mx-auto py-6 lg:py-0 lg:h-[60px] flex flex-wrap justify-center lg:justify-around gap-x-6 gap-y-4 px-4 text-[#b28c2f] uppercase tracking-[2px] lg:tracking-[3px] text-[9px] lg:text-[10px]">
            <div className="flex items-center gap-2"><FiPackage className="text-[#d4af37] text-[16px] sm:text-[18px]" /><p>Cash On Delivery</p></div>
            <div className="flex items-center gap-2"><FiTruck className="text-[#d4af37] text-[16px] sm:text-[18px]" /><p>Free Shipping</p></div>
            <div className="flex items-center gap-2"><FiRepeat className="text-[#d4af37] text-[16px] sm:text-[18px]" /><p>Easy Returns</p></div>
            <div className="flex items-center gap-2"><FiShield className="text-[#d4af37] text-[16px] sm:text-[18px]" /><p>Secure Payment</p></div>
            <div className="flex items-center gap-2"><FiMessageSquare className="text-[#d4af37] text-[16px] sm:text-[18px]" /><p>24/7 Support</p></div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section ref={categoriesRef} className="py-16 lg:py-24 px-6 lg:px-10 overflow-hidden">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, amount: 0.2 }} 
            variants={staggerContainer}
            className="text-center"
          >
            <motion.p variants={fadeInUp} className="text-[#d4af37] uppercase tracking-[6px] text-[10px] lg:text-[11px] mb-3">Browse</motion.p>
            <motion.h2 variants={fadeInUp} className="text-[#1b1208] text-[32px] md:text-[40px] font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>Shop by Categories</motion.h2>
            <motion.div variants={fadeInUp} className="w-[30px] h-[1px] bg-[#d4af37] mx-auto mt-4"></motion.div>
          </motion.div>

          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, amount: 0.1 }} 
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 max-w-[1400px] mx-auto"
          >
            {categories.map((item, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Link to={item.path} className="block bg-white border border-[#ece2d3] overflow-hidden group cursor-pointer h-full">
                  <div className="h-[280px] sm:h-[240px] md:h-[220px] overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                  </div>
                  <div className="text-center py-5">
                    <h3 className="text-[22px] text-[#1b1208] font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>{item.name}</h3>
                    <p className="text-[#b89d62] mt-2 tracking-[2px] uppercase text-[10px]">{item.count}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* BEST SELLERS */}
        <section className="pb-16 lg:pb-24 px-6 lg:px-10 overflow-hidden">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, amount: 0.2 }} 
            variants={staggerContainer}
            className="text-center"
          >
            <motion.p variants={fadeInUp} className="text-[#d4af37] uppercase tracking-[6px] text-[10px] lg:text-[11px] mb-3">Popular</motion.p>
            <motion.h2 variants={fadeInUp} className="text-[#1b1208] text-[32px] md:text-[40px] font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>Best Sellers</motion.h2>
            <motion.div variants={fadeInUp} className="w-[30px] h-[1px] bg-[#d4af37] mx-auto mt-4"></motion.div>
          </motion.div>

          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, amount: 0.1 }} 
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 max-w-[1400px] mx-auto"
          >
            {featuredProducts.map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="bg-white border border-[#ece2d3] overflow-hidden group flex flex-col">
                <div className="h-[320px] sm:h-[260px] md:h-[240px] overflow-hidden relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                  <div className="absolute top-3 left-3 bg-[#140904] text-[#d4af37] text-[9px] tracking-[3px] px-3 py-1.5 uppercase font-bold">{item.tag}</div>
                </div>
                <div className="p-5 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-[#1b1208] text-[20px] font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>{item.name}</h3>
                    <p className="text-[#8c7a65] text-[10px] uppercase tracking-[1.5px] mt-1.5 font-medium">{item.weight}g • {item.material}</p>
                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                      <p className="text-[#c9a84c] text-[18px] font-bold">{formatPrice(item.price)}</p>
                      <p className="line-through text-[#99876f] text-[13px]">{formatPrice(item.originalPrice)}</p>
                      <span className="bg-[#f0e3c8] text-[#140b04] text-[9px] font-bold px-2 py-1 ml-auto">{item.discount}</span>
                    </div>
                  </div>
                  <button className="w-full h-[48px] bg-[#140904] text-white uppercase tracking-[3px] text-[11px] font-bold mt-6 hover:bg-[#c9a84c] hover:text-black transition">Add To Cart</button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ================= NEWSLETTER SECTION ================= */}
        <section className="bg-[#120b06] py-20 px-6 lg:px-10 border-t border-[#2a1d13] overflow-hidden">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={staggerContainer}
            className="max-w-[1400px] mx-auto flex flex-col items-center text-center"
          >
            
            <motion.div variants={fadeInUp} className="flex justify-center gap-6 text-[#755d38] text-[11px] mb-5">
              <PiStarFourFill className="text-[#d4af37] text-[18px]" />
              <PiStarFourFill className="text-[#d4af37] text-[18px]" />
              <PiStarFourFill className="text-[#d4af37] text-[18px]" />
            </motion.div>
            
            <motion.h2 variants={fadeInUp} className="text-white text-[32px] md:text-[40px] font-bold mb-3" style={{ fontFamily: '"Playfair Display", serif' }}>
              Join Our Inner Circle
            </motion.h2>
            
            <motion.p variants={fadeInUp} className="text-[#8c7a65] text-[13px] md:text-[14px] mb-8 tracking-wide max-w-[600px] px-4">
              Get early access to new collections, exclusive offers, and styling inspiration.
            </motion.p>
            
            <motion.form variants={fadeInUp} className="flex flex-col sm:flex-row w-full max-w-[500px] justify-center gap-3 sm:gap-0 sm:h-[50px]" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email address" required className="flex-1 h-[50px] sm:h-full bg-[#1a110a] border border-[#36271c] text-white px-5 text-[13px] outline-none placeholder-[#5e4f40] focus:border-[#c9a84c] transition" />
              <button type="submit" className="bg-[#c9a84c] text-[#140b04] h-[50px] sm:h-full px-8 uppercase tracking-[2px] text-[11px] font-bold hover:bg-[#e0bc55] transition w-full sm:w-auto">Subscribe</button>
            </motion.form>
            
          </motion.div>
        </section>
      </div>

      {/* ================= INTRO OVERLAY (UNCHANGED) ================= */}
      {!hideIntro && (
        <div
          className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#120904] transition-all duration-[2200ms] ease-[cubic-bezier(0.19,1,0.22,1)] ${
            showPage ? "scale-[14] opacity-0" : "scale-100 opacity-100"
          }`}
          style={{ transformOrigin: "center" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#140904] via-[#0f0804] to-[#1b1208]"></div>
          <div className="absolute top-[-100px] left-[-100px] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-yellow-500/10 blur-3xl rounded-full"></div>
          <div className="absolute bottom-[-100px] right-[-100px] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-yellow-400/10 blur-3xl rounded-full"></div>

          <div className="relative flex items-center justify-center">
            <h1
              className={`absolute text-white font-bold tracking-[6px] md:tracking-[8px] transition-all duration-[1800ms] delay-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                animate ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
              style={{ fontFamily: '"Playfair Display", serif', fontSize: "clamp(50px, 10vw, 88px)" }}
            >
              ASHOK
            </h1>

            <div
              className={`absolute text-[#d4af37] transition-all duration-[2200ms] ease-[cubic-bezier(0.19,1,0.22,1)] ${
                animate ? "translate-x-[150px] md:translate-x-[260px] translate-y-0 opacity-100" : "translate-x-0 translate-y-[250px] opacity-0"
              }`}
              style={{ fontSize: "clamp(50px, 10vw, 92px)", filter: "drop-shadow(0 0 15px rgba(212,175,55,0.45))" }}
            >
              <PiStarFourFill />
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}