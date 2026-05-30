import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiHome, FiBox, FiList, FiPlusSquare, FiFolderPlus, 
  FiShoppingCart, FiDollarSign, FiCheckCircle, FiPackage, 
  FiEdit2, FiMenu, FiX, FiStar, FiHeart, FiLink 
} from "react-icons/fi";
import { FaRing } from "react-icons/fa";
import { 
  getAllProducts, getProductsByCategory, ringsProducts, earringsProducts, 
  pendantsProducts, chainsProducts, formatPrice 
} from "../services/productsService";

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    id: "", name: "", category: "rings", price: "", originalPrice: "", 
    weight: "", material: "", purity: "", gemstone: "None", hallmark: "", 
    size: "", tag: "NEW", description: "", image: "", stock: "50",
  });

  // --- STRICT SCROLL LOCK FOR MOBILE MENU ---
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isMobileMenuOpen]);

  // --- MOCK DATA ---
  const allProducts = getAllProducts();
  const stats = { 
    products: allProducts.length, 
    categories: 4, 
    orders: 128, 
    value: `₹${allProducts.reduce((sum, p) => sum + p.price, 0) / 100}` 
  };
  
  const categoryStats = [
    { icon: <FaRing size={18} />, name: "Rings", count: ringsProducts.length },
    { icon: <FiStar size={20} />, name: "Earrings", count: earringsProducts.length },
    { icon: <FiHeart size={20} />, name: "Pendants", count: pendantsProducts.length },
    { icon: <FiLink size={20} />, name: "Chains", count: chainsProducts.length },
  ];

  const recentActivity = [
    { icon: <FiShoppingCart size={14} />, text: "New order: #LUM-2891 — ₹299", time: "2 min ago" },
    { icon: <FiCheckCircle size={14} />, text: "Product added: Rose Gold Pendant", time: "1 hr ago" },
    { icon: <FiPackage size={14} />, text: "Order delivered: #LUM-2885", time: "3 hrs ago" },
  ];

  const ordersList = [
    { id: "#LUM-2891", customer: "Priya Sharma", item: "Cursive Name Necklace", amount: "₹299", status: "SHIPPED", date: "28 May 2026" },
    { id: "#LUM-2890", customer: "Anjali Reddy", item: "Heart Name Ring", amount: "₹349", status: "PROCESSING", date: "27 May 2026" },
    { id: "#LUM-2889", customer: "Meera Iyer", item: "Gold Hoop Earrings", amount: "₹279", status: "DELIVERED", date: "26 May 2026" },
    { id: "#LUM-2888", customer: "Sita Krishnan", item: "Mangalsutra Chain", amount: "₹449", status: "DELIVERED", date: "25 May 2026" },
    { id: "#LUM-2887", customer: "Divya Kumar", item: "Rose Gold Pendant", amount: "₹419", status: "PENDING", date: "24 May 2026" },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case "SHIPPED": return "bg-[#e3f2fd] text-[#1976d2] border border-[#bbdefb]";
      case "PROCESSING": return "bg-[#fff8e1] text-[#fbc02d] border border-[#ffecb3]";
      case "DELIVERED": return "bg-[#e8f5e9] text-[#388e3c] border border-[#c8e6c9]";
      case "PENDING": return "bg-[#fbe9e7] text-[#f57c00] border border-[#ffccbc]";
      default: return "bg-gray-100 text-gray-800 border border-gray-200";
    }
  };

  // --- RENDER FUNCTIONS FOR VIEWS ---

  const renderOverview = () => (
    <motion.div variants={containerVariants} initial="hidden" animate="show">
      <motion.h2 variants={itemVariants} className="text-[#140904] text-[32px] mb-8" style={{ fontFamily: '"Playfair Display", serif' }}>
        Dashboard Overview
      </motion.h2>
      
      {/* 4 Stat Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { icon: <FiBox />, label: "TOTAL PRODUCTS", value: stats.products },
          { icon: <FiList />, label: "CATEGORIES", value: stats.categories },
          { icon: <FiPackage />, label: "TOTAL ORDERS", value: stats.orders },
          { icon: <FiDollarSign />, label: "CATALOGUE VALUE", value: stats.value },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 border border-[#ece2d3] shadow-sm">
            <span className="text-[20px] text-[#d4af37] block mb-4">{stat.icon}</span>
            <h3 className="text-[#140904] text-[28px] font-bold leading-none mb-2" style={{ fontFamily: '"Playfair Display", serif' }}>{stat.value}</h3>
            <p className="text-[#8c7a65] text-[11px] font-bold uppercase tracking-[1px]">{stat.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Split Section */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 border border-[#ece2d3] shadow-sm">
          <h3 className="text-[#140904] text-[22px] mb-6" style={{ fontFamily: '"Playfair Display", serif' }}>Products by Category</h3>
          <div className="flex flex-col gap-4">
            {categoryStats.map((cat, i) => (
              <div key={i} className="flex justify-between items-center border-b border-[#f3efe8] pb-4 last:border-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <span className="text-[18px] text-[#d4af37]">{cat.icon}</span>
                  <span className="text-[#140904] text-[14px] font-bold">{cat.name}</span>
                </div>
                <span className="text-[#140904] text-[13px] font-bold">{cat.count} items</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 border border-[#ece2d3] shadow-sm">
          <h3 className="text-[#140904] text-[22px] mb-6" style={{ fontFamily: '"Playfair Display", serif' }}>Recent Activity</h3>
          <div className="flex flex-col gap-5">
            {recentActivity.map((act, i) => (
              <div key={i} className="flex items-start gap-4 border-b border-[#f3efe8] pb-5 last:border-0 last:pb-0">
                <div className="w-8 h-8 rounded-full bg-[#fdfbf7] border border-[#ece2d3] flex items-center justify-center text-[#d4af37] flex-shrink-0">
                  {act.icon}
                </div>
                <div>
                  <p className="text-[#140904] text-[14px]">{act.text}</p>
                  <p className="text-[#8c7a65] text-[11px] mt-1">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );

  const renderProducts = () => {
    const categories = [
      { type: "RINGS", products: ringsProducts, icon: <FaRing /> },
      { type: "EARRINGS", products: earringsProducts, icon: <FiStar /> },
      { type: "PENDANTS", products: pendantsProducts, icon: <FiHeart /> },
      { type: "CHAINS", products: chainsProducts, icon: <FiLink /> },
    ];

    return (
      <motion.div variants={containerVariants} initial="hidden" animate="show">
        <motion.h2 variants={itemVariants} className="text-[#140904] text-[32px] mb-8" style={{ fontFamily: '"Playfair Display", serif' }}>All Products</motion.h2>
        {categories.map((group, idx) => (
          <motion.div variants={itemVariants} key={idx} className="bg-white border border-[#ece2d3] shadow-sm mb-8 overflow-hidden">
            <h3 className="text-[#8c7a65] text-[11px] font-bold uppercase tracking-[2px] px-8 py-4 bg-[#faf8f4] border-b border-[#ece2d3] flex items-center gap-2">
              <span className="text-[14px] text-[#d4af37]">{group.icon}</span> {group.type} 
              <span className="text-gray-400 ml-auto">({group.products.length} items)</span>
            </h3>
            <div className="divide-y divide-[#f3efe8]">
              {group.products.map((item, i) => (
                <div key={i} className="flex items-center justify-between px-8 py-4 hover:bg-[#fdfbf7] transition">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 rounded-md bg-[#f8f6f2] flex items-center justify-center text-[18px] flex-shrink-0 overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-[#140904] text-[14px] font-bold truncate" style={{ fontFamily: '"Playfair Display", serif' }}>{item.name}</span>
                        {item.tag && <span className="text-[#140904] text-[8px] font-bold uppercase tracking-[1px] px-2 py-1 bg-[#f3e7cb] whitespace-nowrap flex-shrink-0">{item.tag}</span>}
                      </div>
                      <div className="text-[#8c7a65] text-[11px] flex gap-3 flex-wrap">
                        <span>ID: {item.id}</span>
                        <span>•</span>
                        <span>{item.weight}g</span>
                        <span>•</span>
                        <span>{item.material}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-8 flex-shrink-0">
                    <div className="text-right hidden md:block">
                      <p className="text-[#140904] font-bold text-[13px]">{formatPrice(item.price)}</p>
                      <p className="text-[#99876f] text-[11px] line-through">{formatPrice(item.originalPrice)}</p>
                      <p className="text-[#d4af37] text-[10px] font-bold mt-1">Stock: {item.stock}</p>
                    </div>
                    <button className="text-[#c62828] flex items-center gap-1 text-[10px] border border-[#ffcdd2] px-3 py-1.5 hover:bg-[#ffebee] transition whitespace-nowrap font-bold">
                      <FiEdit2 /> Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    );
  };

  const renderCategories = () => (
    <motion.div variants={containerVariants} initial="hidden" animate="show">
      <motion.h2 variants={itemVariants} className="text-[#140904] text-[32px] mb-8" style={{ fontFamily: '"Playfair Display", serif' }}>Categories</motion.h2>
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { name: "Rings", desc: "Personalised name rings & bands", count: "6 products", icon: <FaRing />, tag: "RINGS" },
          { name: "Earrings", desc: "Studs, hoops, jhumkas & more", count: "6 products", icon: <FiStar />, tag: "EARRINGS" },
          { name: "Pendants", desc: "Customised name pendants with love", count: "8 products", icon: <FiHeart />, tag: "PENDANTS" },
          { name: "Chains", desc: "Fine chains for every style", count: "5 products", icon: <FiLink />, tag: "CHAINS" },
        ].map((cat, i) => (
          <div key={i} className="bg-white p-8 border border-[#ece2d3] shadow-sm flex items-center justify-between hover:shadow-md transition cursor-pointer group">
            <div className="flex items-center gap-6">
              <span className="text-[32px] text-[#140904] group-hover:text-[#d4af37] transition-colors">{cat.icon}</span>
              <div>
                <h3 className="text-[#140904] text-[22px] mb-1" style={{ fontFamily: '"Playfair Display", serif' }}>{cat.name}</h3>
                <p className="text-[#8c7a65] text-[13px] mb-2">{cat.desc}</p>
                <p className="text-[#140904] text-[11px] font-bold">{cat.count}</p>
              </div>
            </div>
            <span className="text-[#140904] text-[10px] font-bold tracking-[2px] uppercase">{cat.tag}</span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );

  const renderAddProduct = () => (
    <motion.div variants={containerVariants} initial="hidden" animate="show">
      <motion.h2 variants={itemVariants} className="text-[#140904] text-[32px] mb-8" style={{ fontFamily: '"Playfair Display", serif' }}>Add New Product</motion.h2>
      <motion.div variants={itemVariants} className="bg-white border border-[#ece2d3] shadow-sm p-5 md:p-8 max-w-[1000px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* BASIC INFO */}
          <div className="md:col-span-2 bg-[#faf8f4] p-6 border border-[#ece2d3]">
            <h3 className="text-[#140904] flex items-center gap-2 text-[14px] font-bold uppercase tracking-[1px] mb-4">
              <FiList className="text-[#d4af37]" /> Basic Product Info
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Product Name *</label>
                <input type="text" placeholder="e.g. Cursive Name Necklace" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} className="border border-[#ece2d3] p-3 text-[13px] outline-none focus:border-[#d4af37]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Product ID</label>
                <input type="text" placeholder="e.g. RING-001" value={newProduct.id} onChange={(e) => setNewProduct({...newProduct, id: e.target.value})} className="border border-[#ece2d3] p-3 text-[13px] outline-none focus:border-[#d4af37] bg-[#f5f3f0]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Category *</label>
                <select value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value})} className="border border-[#ece2d3] p-3 text-[13px] outline-none focus:border-[#d4af37] bg-white">
                  <option value="rings">Rings</option>
                  <option value="earrings">Earrings</option>
                  <option value="pendants">Pendants</option>
                  <option value="chains">Chains</option>
                </select>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Description</label>
              <textarea placeholder="Product description..." value={newProduct.description} onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} className="border border-[#ece2d3] p-3 text-[13px] outline-none focus:border-[#d4af37] h-24 resize-none" />
            </div>
          </div>

          {/* PRICING */}
          <div className="bg-[#faf8f4] p-6 border border-[#ece2d3]">
            <h3 className="text-[#140904] flex items-center gap-2 text-[14px] font-bold uppercase tracking-[1px] mb-4">
              <FiDollarSign className="text-[#d4af37]" /> Pricing
            </h3>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Sale Price (₹) *</label>
                <input type="number" placeholder="299" value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} className="border border-[#ece2d3] p-3 text-[13px] outline-none focus:border-[#d4af37]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Original Price (₹)</label>
                <input type="number" placeholder="599" value={newProduct.originalPrice} onChange={(e) => setNewProduct({...newProduct, originalPrice: e.target.value})} className="border border-[#ece2d3] p-3 text-[13px] outline-none focus:border-[#d4af37]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Stock</label>
                <input type="number" placeholder="50" value={newProduct.stock} onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})} className="border border-[#ece2d3] p-3 text-[13px] outline-none focus:border-[#d4af37]" />
              </div>
            </div>
          </div>

          {/* JEWELRY SPECIFIC - PART 1 */}
          <div className="bg-[#faf8f4] p-6 border border-[#ece2d3]">
            <h3 className="text-[#140904] flex items-center gap-2 text-[14px] font-bold uppercase tracking-[1px] mb-4">
              <FiStar className="text-[#d4af37]" /> Jewelry Details
            </h3>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Weight (Grams) *</label>
                <input type="number" placeholder="2.5" step="0.1" value={newProduct.weight} onChange={(e) => setNewProduct({...newProduct, weight: e.target.value})} className="border border-[#ece2d3] p-3 text-[13px] outline-none focus:border-[#d4af37]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Material *</label>
                <select value={newProduct.material} onChange={(e) => setNewProduct({...newProduct, material: e.target.value})} className="border border-[#ece2d3] p-3 text-[13px] outline-none focus:border-[#d4af37] bg-white">
                  <option value="">Select Material</option>
                  <option value="18K Gold-Plated Sterling Silver">18K Gold-Plated Sterling Silver</option>
                  <option value="22K Gold">22K Gold</option>
                  <option value="14K Solid Gold">14K Solid Gold</option>
                  <option value="18K Solid Gold">18K Solid Gold</option>
                  <option value="18K Rose Gold-Plated Sterling Silver">18K Rose Gold-Plated Sterling Silver</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Purity *</label>
                <select value={newProduct.purity} onChange={(e) => setNewProduct({...newProduct, purity: e.target.value})} className="border border-[#ece2d3] p-3 text-[13px] outline-none focus:border-[#d4af37] bg-white">
                  <option value="">Select Purity</option>
                  <option value="18K">18K</option>
                  <option value="22K">22K</option>
                  <option value="14K">14K</option>
                  <option value="18K Rose Gold">18K Rose Gold</option>
                </select>
              </div>
            </div>
          </div>

          {/* JEWELRY SPECIFIC - PART 2 */}
          <div className="md:col-span-2 bg-[#faf8f4] p-6 border border-[#ece2d3]">
            <h3 className="text-[#140904] flex items-center gap-2 text-[14px] font-bold uppercase tracking-[1px] mb-4">
              <FaRing className="text-[#d4af37]" /> Gemstone & Hallmark
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Gemstone</label>
                <select value={newProduct.gemstone} onChange={(e) => setNewProduct({...newProduct, gemstone: e.target.value})} className="border border-[#ece2d3] p-3 text-[13px] outline-none focus:border-[#d4af37] bg-white">
                  <option value="None">None</option>
                  <option value="Lab-Grown Diamond (VVS1)">Lab-Grown Diamond (VVS1)</option>
                  <option value="Lab-Grown Diamond (VS1)">Lab-Grown Diamond (VS1)</option>
                  <option value="Freshwater Pearl">Freshwater Pearl</option>
                  <option value="Red Coral Bead">Red Coral Bead</option>
                  <option value="Red Coral Bead + Black Beads">Red Coral Bead + Black Beads</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Hallmark</label>
                <select value={newProduct.hallmark} onChange={(e) => setNewProduct({...newProduct, hallmark: e.target.value})} className="border border-[#ece2d3] p-3 text-[13px] outline-none focus:border-[#d4af37] bg-white">
                  <option value="">Select Hallmark</option>
                  <option value="Indian Hallmark">Indian Hallmark</option>
                  <option value="BIS Hallmarked">BIS Hallmarked</option>
                  <option value="No Hallmark">No Hallmark</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Size</label>
                <input type="text" placeholder="e.g. Adjustable, 45cm, Free Size" value={newProduct.size} onChange={(e) => setNewProduct({...newProduct, size: e.target.value})} className="border border-[#ece2d3] p-3 text-[13px] outline-none focus:border-[#d4af37]" />
              </div>
            </div>
          </div>

          {/* METADATA */}
          <div className="bg-[#faf8f4] p-6 border border-[#ece2d3]">
            <h3 className="text-[#140904] flex items-center gap-2 text-[14px] font-bold uppercase tracking-[1px] mb-4">
              <FiList className="text-[#d4af37]" /> Badge & Image
            </h3>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Badge</label>
                <select value={newProduct.tag} onChange={(e) => setNewProduct({...newProduct, tag: e.target.value})} className="border border-[#ece2d3] p-3 text-[13px] outline-none focus:border-[#d4af37] bg-white">
                  <option value="">No Badge</option>
                  <option value="BEST SELLER">BEST SELLER</option>
                  <option value="NEW">NEW</option>
                  <option value="TRENDING">TRENDING</option>
                  <option value="POPULAR">POPULAR</option>
                  <option value="PREMIUM">PREMIUM</option>
                  <option value="LIMITED">LIMITED</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Product Image URL</label>
                <input type="text" placeholder="https://..." value={newProduct.image} onChange={(e) => setNewProduct({...newProduct, image: e.target.value})} className="border border-[#ece2d3] p-3 text-[13px] outline-none focus:border-[#d4af37]" />
              </div>
            </div>
          </div>

          <div className="bg-[#faf8f4] p-6 border border-[#ece2d3]">
            <h3 className="text-[#140904] flex items-center gap-2 text-[14px] font-bold uppercase tracking-[1px] mb-4">
              <FiCheckCircle className="text-[#d4af37]" /> Status
            </h3>
            <div className="flex flex-col gap-4">
              <p className="text-[#8c7a65] text-[12px]">Price: {formatPrice(parseInt(newProduct.price) * 100 || 0)}</p>
              <p className="text-[#8c7a65] text-[12px]">Weight: {newProduct.weight}g</p>
              <p className="text-[#8c7a65] text-[12px]">Material: {newProduct.material || "Not selected"}</p>
              <button className="bg-[#140904] text-white py-3 uppercase tracking-[2px] text-[11px] font-bold hover:bg-[#d4af37] hover:text-[#140904] transition w-full">
                Save Product
              </button>
            </div>
          </div>

        </div>
      </motion.div>
    </motion.div>
  );

  const renderAddCategory = () => (
    <motion.div variants={containerVariants} initial="hidden" animate="show">
      <motion.h2 variants={itemVariants} className="text-[#140904] text-[32px] mb-8" style={{ fontFamily: '"Playfair Display", serif' }}>Add New Category</motion.h2>
      <motion.div variants={itemVariants} className="bg-white border border-[#ece2d3] shadow-sm p-8 max-w-[800px]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Category ID *</label>
            <input type="text" placeholder="bracelets" className="border border-[#ece2d3] p-3 text-[14px] outline-none focus:border-[#d4af37]" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[#140904] text-[11px] font-bold uppercase tracking-[1px]">Display Name *</label>
            <input type="text" placeholder="Bracelets" className="border border-[#ece2d3] p-3 text-[14px] outline-none focus:border-[#d4af37]" />
          </div>
          <button className="bg-[#140904] text-white py-4 uppercase tracking-[2px] text-[12px] font-bold hover:bg-[#d4af37] hover:text-[#140904] transition mt-4 w-full md:w-[200px]">
            Save Category
          </button>
        </div>
      </motion.div>
    </motion.div>
  );

  const renderOrders = () => (
    <motion.div variants={containerVariants} initial="hidden" animate="show">
      <motion.h2 variants={itemVariants} className="text-[#140904] text-[32px] mb-8" style={{ fontFamily: '"Playfair Display", serif' }}>Orders</motion.h2>
      <motion.div variants={itemVariants} className="bg-white border border-[#ece2d3] shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="border-b border-[#140904] bg-[#faf8f4]">
              <th className="py-4 px-6 text-[#140904] text-[11px] font-bold uppercase tracking-[1.5px]">Order ID</th>
              <th className="py-4 px-6 text-[#140904] text-[11px] font-bold uppercase tracking-[1.5px]">Customer</th>
              <th className="py-4 px-6 text-[#140904] text-[11px] font-bold uppercase tracking-[1.5px]">Amount</th>
              <th className="py-4 px-6 text-[#140904] text-[11px] font-bold uppercase tracking-[1.5px]">Status</th>
              <th className="py-4 px-6 text-[#140904] text-[11px] font-bold uppercase tracking-[1.5px]">Date</th>
            </tr>
          </thead>
          <tbody>
            {ordersList.map((order, i) => (
              <tr key={i} className="border-b border-[#f3efe8] hover:bg-[#fdfbf7] transition">
                <td className="py-5 px-6 font-bold text-[#140904]">{order.id}</td>
                <td className="py-5 px-6">
                  <p className="text-[#140904] font-bold text-[14px]">{order.customer}</p>
                  <p className="text-[#8c7a65] text-[12px] mt-0.5">{order.item}</p>
                </td>
                <td className="py-5 px-6 font-bold text-[#140904]">{order.amount}</td>
                <td className="py-5 px-6">
                  <span className={`px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-[1px] ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="py-5 px-6 text-[#140904] text-[14px]">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="flex min-h-screen bg-[#faf8f4] font-sans antialiased text-[#1b1208]">
      
      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 w-full h-[70px] bg-[#fdfbf7] border-b border-[#ece2d3] flex items-center justify-between px-6 z-30">
        <Link to="/" className="text-[#1b1208] text-[18px] tracking-[3px] uppercase font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>
          ASHOK <span className="text-[#d4af37] text-[16px]">✦</span>
        </Link>
        <button onClick={() => setIsMobileMenuOpen(true)} className="text-[#1b1208] text-[24px]">
          <FiMenu />
        </button>
      </div>

      {/* MOBILE OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* RESPONSIVE SIDEBAR */}
      <aside className={`w-[260px] bg-[#fdfbf7] border-r border-[#ece2d3] flex flex-col flex-shrink-0 fixed h-full z-50 transition-transform duration-300 ease-in-out lg:translate-x-0 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        
        {/* LOGO & MOBILE CLOSE */}
        <div className="h-[70px] lg:h-[78px] flex items-center justify-between px-8 border-b border-[#ece2d3]">
          <Link to="/" className="text-[#1b1208] text-[20px] tracking-[3px] uppercase font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>
            ASHOK <span className="text-[#d4af37] text-[18px]">✦</span>
          </Link>
          <button onClick={() => setIsMobileMenuOpen(false)} className="lg:hidden text-[#1b1208] text-[24px]">
            <FiX />
          </button>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className="flex-1 overflow-y-auto py-6">
          <ul className="flex flex-col gap-2 px-4">
            {[
              { id: "overview", label: "Overview", icon: <FiHome /> },
              { id: "products", label: "Products", icon: <FiBox /> },
              { id: "categories", label: "Categories", icon: <FiList /> },
            ].map((tab) => (
              <li key={tab.id}>
                <button
                  onClick={() => { setActiveTab(tab.id); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-sm text-[14px] transition-all duration-300 ${
                    activeTab === tab.id 
                      ? "bg-[#f3e7cb] text-[#140904] font-bold border-l-4 border-[#d4af37]" 
                      : "text-[#5c5041] hover:bg-[#f3efe8] hover:text-[#140904] border-l-4 border-transparent font-medium"
                  }`}
                >
                  <span className="text-[18px]">{tab.icon}</span> {tab.label}
                </button>
              </li>
            ))}

            <li className="my-2 border-t border-[#ece2d3]"></li>

            {[
              { id: "add-product", label: "Add Product", icon: <FiPlusSquare /> },
              { id: "add-category", label: "Add Category", icon: <FiFolderPlus /> },
              { id: "orders", label: "Orders", icon: <FiShoppingCart /> },
            ].map((tab) => (
              <li key={tab.id}>
                <button
                  onClick={() => { setActiveTab(tab.id); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-sm text-[14px] transition-all duration-300 ${
                    activeTab === tab.id 
                      ? "bg-[#f3e7cb] text-[#140904] font-bold border-l-4 border-[#d4af37]" 
                      : "text-[#5c5041] hover:bg-[#f3efe8] hover:text-[#140904] border-l-4 border-transparent font-medium"
                  }`}
                >
                  <span className="text-[18px]">{tab.icon}</span> {tab.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        
        {/* BOTTOM USER/EXIT */}
        <div className="p-6 border-t border-[#ece2d3]">
          <Link to="/" className="text-[#8c7a65] text-[12px] font-bold uppercase tracking-[1.5px] hover:text-[#140904] transition flex items-center gap-2">
            <span>←</span> Back to Store
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:ml-[260px] min-h-screen pt-[100px] lg:pt-14 px-6 lg:px-14 pb-14 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "overview" && renderOverview()}
            {activeTab === "products" && renderProducts()}
            {activeTab === "categories" && renderCategories()}
            {activeTab === "add-product" && renderAddProduct()}
            {activeTab === "add-category" && renderAddCategory()}
            {activeTab === "orders" && renderOrders()}
          </motion.div>
        </AnimatePresence>
      </main>

    </div>
  );
}