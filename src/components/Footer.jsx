// components/Footer.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- FRAMER MOTION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } 
  },
};

export default function Footer() {
  const [clicks, setClicks] = useState(0);
  const [isAscending, setIsAscending] = useState(false);

  const handleLogoClick = () => {
    // Prevent clicking while the star is currently shooting up
    if (isAscending) return;

    const newClicks = clicks + 1;
    setClicks(newClicks);

    // On the 3rd click, blast off!
    if (newClicks === 3) {
      setIsAscending(true);

      // 1. Smooth scroll to top
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      // 2. Dispatch optional event for Hero pulse
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent("ascensionComplete"));
      }, 800);

      // 3. Reset everything invisibly after it goes off screen
      setTimeout(() => {
        setIsAscending(false);
        setClicks(0); // Reset clicks so the sequence can be repeated!
      }, 1500);
    }
  };

  const collections = ["Rings", "Earrings", "Pendants", "Chains"];
  const policies = ["Terms", "Shipping", "Refund", "Privacy"];
  const support = ["Contact", "Track Order", "Size Guide", "FAQ"];

  return (
    <footer className="bg-gradient-to-r from-[#2b1c0c] to-[#1a1007] pt-16 lg:pt-20 pb-8 px-6 sm:px-10 lg:px-20 overflow-hidden">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-[1550px] mx-auto"
      >
        {/* MAIN GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          
          {/* BRAND COLUMN */}
          <motion.div variants={itemVariants} className="relative z-50">
            <button
              onClick={handleLogoClick}
              className="group flex items-center gap-2 text-white text-[28px] lg:text-[32px] uppercase font-bold tracking-[2px] outline-none cursor-pointer"
              style={{ fontFamily: '"Playfair Display", serif' }}
              title="Click the star..."
            >
              <span className="group-hover:text-[#f3d37a] transition-colors duration-300">ASHOK</span>
              
              {/* SHOOTING STAR CONTAINER */}
              <motion.div
                // If ascending, shoot 150vh upwards. Otherwise, stay at 0.
                animate={isAscending ? { y: "-150vh", scale: 1.5 } : { y: 0, scale: 1 }}
                // Blast off smoothly, but snap back instantly (duration: 0) when resetting
                transition={isAscending ? { duration: 1.2, ease: [0.5, 0, 0.2, 1] } : { duration: 0 }}
                className="relative flex justify-center items-center"
              >
                {/* THE GOLDEN TRAIL */}
                <AnimatePresence>
                  {isAscending && (
                    <motion.div
                      initial={{ opacity: 1, height: 0 }}
                      animate={{ opacity: 0, height: "400px" }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="absolute top-1/2 left-1/2 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-t from-transparent via-[#d4af37] to-[#fff] blur-[1px]"
                      style={{ transformOrigin: "top" }}
                    />
                  )}
                </AnimatePresence>

                {/* THE STAR ITSELF */}
                <motion.span
                  // Spin 180deg per click. On ascension, spin wildly.
                  animate={{ 
                    rotate: clicks * 180 + (isAscending ? 360 : 0), 
                    color: isAscending ? "#fff" : "#d4af37" 
                  }}
                  transition={
                    isAscending 
                      ? { duration: 1 } 
                      : clicks === 0 
                        ? { duration: 0 } // Snap back instantly when reset
                        : { type: "spring", stiffness: 200, damping: 12 } // Bouncy spin on clicks 1 & 2
                  }
                  className="text-[20px] lg:text-[24px] inline-block relative z-10"
                  style={{ filter: isAscending ? "drop-shadow(0 0 10px rgba(212,175,55,1))" : "none" }}
                >
                  ✦
                </motion.span>
              </motion.div>
            </button>

            {/* Click Indicator (Optional visual cue to click 3 times) */}
            <div className="flex gap-1.5 mt-2 ml-1 h-[4px]">
              {[0, 1, 2].map((i) => (
                <div 
                  key={i} 
                  className={`h-full w-4 rounded-full transition-all duration-300 ${
                    clicks > i ? "bg-[#d4af37]" : "bg-[#4d3921]"
                  }`} 
                />
              ))}
            </div>

            <p className="text-[#a08d74] leading-7 lg:leading-8 mt-4 lg:mt-5 text-[14px] lg:text-[15px] max-w-[300px]">
              Personalised fine jewellery crafted with love. Each piece tells your unique story.
            </p>
          </motion.div>

          {/* COLLECTIONS COLUMN */}
          <motion.div variants={itemVariants}>
            <h3 className="text-[#d4af37] uppercase tracking-[4px] text-[11px] mb-5 lg:mb-6 font-bold">
              Collections
            </h3>
            <div className="flex flex-col gap-3 lg:gap-4 text-[#c7b9a3] text-[14px] lg:text-[15px]">
              {collections.map((item, i) => (
                <motion.button 
                  key={i}
                  whileHover={{ x: 5, color: "#d4af37" }}
                  transition={{ duration: 0.2 }}
                  className="text-left w-fit origin-left transition-colors"
                >
                  {item}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* POLICIES COLUMN */}
          <motion.div variants={itemVariants}>
            <h3 className="text-[#d4af37] uppercase tracking-[4px] text-[11px] mb-5 lg:mb-6 font-bold">
              Policies
            </h3>
            <div className="flex flex-col gap-3 lg:gap-4 text-[#c7b9a3] text-[14px] lg:text-[15px]">
              {policies.map((item, i) => (
                <motion.button 
                  key={i}
                  whileHover={{ x: 5, color: "#d4af37" }}
                  transition={{ duration: 0.2 }}
                  className="text-left w-fit origin-left transition-colors"
                >
                  {item}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* SUPPORT COLUMN */}
          <motion.div variants={itemVariants}>
            <h3 className="text-[#d4af37] uppercase tracking-[4px] text-[11px] mb-5 lg:mb-6 font-bold">
              Support
            </h3>
            <div className="flex flex-col gap-3 lg:gap-4 text-[#c7b9a3] text-[14px] lg:text-[15px]">
              {support.map((item, i) => (
                <motion.button 
                  key={i}
                  whileHover={{ x: 5, color: "#d4af37" }}
                  transition={{ duration: 0.2 }}
                  className="text-left w-fit origin-left transition-colors"
                >
                  {item}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* BOTTOM BAR */}
        <motion.div 
          variants={itemVariants}
          className="border-t border-[#4d3921] mt-12 lg:mt-16 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[#8f7b63] text-[12px] lg:text-[13px] text-center md:text-left"
        >
          <p>© {new Date().getFullYear()} Ashok Jewellery. All rights reserved.</p>
          <p>Made with <span className="text-[#d4af37]">♡</span> in India</p>
        </motion.div>
        
      </motion.div>
    </footer>
  );
}