import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiShoppingBag } from "react-icons/fi";
import { formatPrice } from "../services/productsService";

// --- FRAMER MOTION VARIANTS ---
const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.3 } }
};

const modalVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1, 
    transition: { type: "spring", stiffness: 300, damping: 25 } 
  },
  exit: { opacity: 0, y: 20, scale: 0.95, transition: { duration: 0.2 } }
};

export default function QuickViewModal({ product, isOpen, onClose, onAddToCart }) {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && product && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-6">
          
          {/* Dark Overlay Background */}
          <motion.div 
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute inset-0 bg-[#140904]/70 backdrop-blur-sm cursor-pointer"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div 
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white w-full max-w-[850px] max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible flex flex-col md:flex-row shadow-2xl relative z-10"
            onClick={e => e.stopPropagation()}
          >
            
            {/* Close Button */}
            <button 
              onClick={onClose} 
              className="absolute top-3 right-3 md:top-5 md:right-5 w-8 h-8 md:w-10 md:h-10 bg-white/80 backdrop-blur md:bg-transparent rounded-full flex items-center justify-center text-[#8c7a65] hover:text-[#1b1208] transition-colors z-20"
              aria-label="Close modal"
            >
              <FiX className="text-[22px] md:text-[24px]" />
            </button>
            
            {/* Product Image */}
            <div className="w-full md:w-[45%] lg:w-1/2 h-[300px] sm:h-[400px] md:h-auto bg-[#f8f6f2] flex items-center justify-center relative overflow-hidden">
              <img 
                src={product.image || product.images?.[0]} 
                alt={product.name} 
                className="w-full h-full object-cover" 
              />
              {/* Optional Tag on Image */}
              {(product.tag || product.discount) && (
                <div className="absolute top-4 left-4 bg-[#140904] text-[#d4af37] text-[9px] tracking-[3px] px-3 py-1.5 uppercase font-bold z-10">
                  {product.tag || product.discount}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="w-full md:w-[55%] lg:w-1/2 p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center">
              
              <div className="flex items-center gap-3 mb-3">
                <p className="text-[#d4af37] text-[10px] tracking-[3px] uppercase font-bold">Quick View</p>
                {product.weight && (
                  <>
                    <span className="w-1 h-1 bg-[#ece2d3] rounded-full"></span>
                    <p className="text-[#8c7a65] text-[10px] tracking-[2px] uppercase font-medium">{product.weight} • Solid Gold</p>
                  </>
                )}
              </div>
              
              <h2 className="text-[#1b1208] text-[24px] sm:text-[28px] md:text-[32px] font-bold leading-tight mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
                {product.name}
              </h2>
              
              <div className="flex items-end gap-3 mb-6">
                <p className="text-[#1b1208] text-[24px] md:text-[28px] font-bold leading-none">
                  {/* Handle both format Price scenarios (String vs Number depending on your service) */}
                  {typeof product.price === 'string' ? product.price : formatPrice(product.price)}
                </p>
                {(product.old || product.originalPrice) && (
                  <p className="line-through text-[#99876f] text-[15px] mb-1">
                    {typeof (product.old || product.originalPrice) === 'string' ? (product.old || product.originalPrice) : formatPrice(product.originalPrice)}
                  </p>
                )}
              </div>

              <p className="text-[#7a6f62] text-[13px] sm:text-[14px] leading-relaxed mb-8 antialiased">
                {product.description || "Hand-crafted in premium 18k gold-plated sterling silver. Each piece is made to order, ensuring timeless elegance and durability."}
              </p>

              <div className="mt-auto md:mt-0 flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => { onAddToCart(product); onClose(); }}
                  className="w-full bg-[#140904] text-white h-[50px] md:h-[54px] uppercase tracking-[3px] text-[11px] sm:text-[12px] font-bold hover:bg-[#d4af37] hover:text-[#140904] transition-colors shadow-md flex items-center justify-center gap-2"
                >
                  <FiShoppingBag className="text-[16px]" /> Add To Bag
                </button>
              </div>
              
              {/* Link to full details page */}
              <div className="mt-6 text-center">
                <a 
                  href={`/product/${product.id || 'default'}`} 
                  className="text-[#8c7a65] text-[11px] uppercase tracking-[2px] font-bold border-b border-transparent hover:border-[#1b1208] hover:text-[#1b1208] transition-all pb-1"
                >
                  View Full Details
                </a>
              </div>

            </div>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}