// components/FilterSidebar.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FilterSidebar() {
  // --- STATES ---
  const [openSections, setOpenSections] = useState({
    price: true,
    weight: true,
    gender: true,
    material: true,
    availability: true,
  });

  const [selectedFilters, setSelectedFilters] = useState(["Women", "Gold Plated", "In Stock"]);

  // --- HANDLERS ---
  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleFilter = (filter) => {
    if (selectedFilters.includes(filter)) {
      setSelectedFilters((prev) => prev.filter((item) => item !== filter));
    } else {
      setSelectedFilters((prev) => [...prev, filter]);
    }
  };

  const clearFilters = () => setSelectedFilters([]);

  // --- REUSABLE ACCORDION COMPONENT ---
  const AccordionSection = ({ title, sectionKey, children }) => {
    const isOpen = openSections[sectionKey];
    return (
      <div className="border-b border-[#ece2d3] last:border-0">
        <button
          onClick={() => toggleSection(sectionKey)}
          className="w-full flex items-center justify-between py-4 text-left hover:text-[#d4af37] transition-colors group outline-none"
        >
          <h3 className="text-[11px] tracking-[3px] uppercase font-bold text-[#1b1208] group-hover:text-[#d4af37] transition-colors">
            {title}
          </h3>
          <span
            className={`text-[#a08d74] text-[18px] transition-transform duration-300 ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          >
            ▾
          </span>
        </button>
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="pb-5 pt-1">{children}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  // --- REUSABLE CUSTOM CHECKBOX ---
  const CustomCheckbox = ({ label }) => {
    const isChecked = selectedFilters.includes(label);
    return (
      <label className="flex items-center gap-3 mb-3 cursor-pointer group last:mb-0">
        <div
          className={`w-4 h-4 flex items-center justify-center transition-all duration-200 border ${
            isChecked
              ? "bg-[#d4af37] border-[#d4af37]" // <-- GOLD BACKGROUND
              : "bg-white border-[#d1c6b4] group-hover:border-[#d4af37]" // <-- GOLD HOVER
          }`}
        >
          {isChecked && (
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#140904" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          )}
        </div>
        <span
          className={`text-[13px] transition-colors ${
            isChecked ? "text-[#140904] font-bold" : "text-[#4a3f35] group-hover:text-[#d4af37]"
          }`}
        >
          {label}
        </span>
      </label>
    );
  };

  return (
    <div className="w-full bg-white border border-[#ece2d3] flex flex-col h-full">
      {/* HEADER SECTION */}
      <div className="flex items-center justify-between p-5 border-b border-[#ece2d3] bg-[#fdfbf7]">
        <h2 className="text-[#140904] text-[16px] font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>
          Filter By
        </h2>
        {selectedFilters.length > 0 && (
          <button
            onClick={clearFilters}
            className="text-[#a08d74] text-[10px] uppercase tracking-[1.5px] font-bold hover:text-[#140904] transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* SCROLLABLE FILTERS CONTENT */}
      <div className="flex-1 overflow-y-auto px-5 custom-scrollbar">
        
        {/* Price Range */}
        <AccordionSection title="Price Range" sectionKey="price">
          <div className="flex items-center gap-2">
            <div className="relative w-full">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a08d74] text-[12px]">₹</span>
              <input
                type="number"
                placeholder="0"
                defaultValue="0"
                className="w-full py-2 pl-7 pr-2 border border-[#ece2d3] bg-[#fdfbf7] text-[13px] outline-none focus:border-[#d4af37] transition font-sans"
              />
            </div>
            <span className="text-[#a08d74]">—</span>
            <div className="relative w-full">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a08d74] text-[12px]">₹</span>
              <input
                type="number"
                placeholder="Max"
                defaultValue="50000"
                className="w-full py-2 pl-7 pr-2 border border-[#ece2d3] bg-[#fdfbf7] text-[13px] outline-none focus:border-[#d4af37] transition font-sans"
              />
            </div>
          </div>
        </AccordionSection>

        {/* Weight (Grams) */}
        <AccordionSection title="Weight (Grams)" sectionKey="weight">
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder="1.0"
              defaultValue="1.0"
              step="0.5"
              className="w-full p-2 border border-[#ece2d3] bg-[#fdfbf7] text-[13px] outline-none focus:border-[#d4af37] transition font-sans text-center"
            />
            <span className="text-[#a08d74]">—</span>
            <input
              type="number"
              placeholder="20.0"
              defaultValue="15.0"
              step="0.5"
              className="w-full p-2 border border-[#ece2d3] bg-[#fdfbf7] text-[13px] outline-none focus:border-[#d4af37] transition font-sans text-center"
            />
          </div>
        </AccordionSection>

        {/* Gender */}
        <AccordionSection title="Gender" sectionKey="gender">
          <div onClick={() => toggleFilter("Women")}><CustomCheckbox label="Women" /></div>
          <div onClick={() => toggleFilter("Men")}><CustomCheckbox label="Men" /></div>
        </AccordionSection>

        {/* Material */}
        <AccordionSection title="Material" sectionKey="material">
          <div onClick={() => toggleFilter("Gold Plated")}><CustomCheckbox label="Gold Plated" /></div>
          <div onClick={() => toggleFilter("Rose Gold")}><CustomCheckbox label="Rose Gold" /></div>
          <div onClick={() => toggleFilter("Silver")}><CustomCheckbox label="Silver" /></div>
          <div onClick={() => toggleFilter("Diamond")}><CustomCheckbox label="Diamond" /></div>
        </AccordionSection>

        {/* Availability */}
        <AccordionSection title="Availability" sectionKey="availability">
          <div onClick={() => toggleFilter("In Stock")}><CustomCheckbox label="In Stock" /></div>
          <div onClick={() => toggleFilter("Pre-Order")}><CustomCheckbox label="Pre-Order" /></div>
        </AccordionSection>
      </div>

      {/* DESKTOP APPLY BUTTON */}
      <div className="hidden lg:block p-5 bg-[#fdfbf7] border-t border-[#ece2d3]">
        <button className="w-full bg-[#140904] text-[#d4af37] py-3.5 text-[11px] tracking-[2px] uppercase font-bold hover:bg-[#d4af37] hover:text-[#140904] transition">
          Apply Filters
        </button>
      </div>
    </div>
  );
}