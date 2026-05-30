import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

export default function CartPage() {
  // Mock Cart Data (In a real app, you would pass this via Context or Props)
  const [cartItems, setCartItems] = useState([
    {
      id: "ASH-001",
      name: "14K Hallmark Diamond Stud Earrings",
      price: 9706,
      qty: 1,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=400&auto=format&fit=crop",
      metal: "14K Solid Gold"
    },
    {
      id: "ASH-045",
      name: "Heart Name Ring",
      price: 349,
      qty: 2,
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=400&auto=format&fit=crop",
      metal: "18K Gold Plated"
    }
  ]);

  const [giftWrap, setGiftWrap] = useState(false);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const increaseQty = (index) => {
    const updated = [...cartItems];
    updated[index].qty += 1;
    setCartItems(updated);
  };

  const decreaseQty = (index) => {
    const updated = [...cartItems];
    if (updated[index].qty > 1) {
      updated[index].qty -= 1;
      setCartItems(updated);
    }
  };

  const removeItem = (index) => {
    setCartItems(cartItems.filter((_, i) => i !== index));
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const shipping = subtotal > 5000 ? 0 : 150; // Free shipping over ₹5000
  const giftWrapFee = giftWrap ? 250 : 0;
  const total = subtotal + shipping + giftWrapFee;

  return (
    <Layout>
      <style>{`
        h1, h2, h3, p, span, div, section { caret-color: transparent; }
        input, textarea { caret-color: auto; }
      `}</style>

      {/* ================= PAGE HERO ================= */}
      <div className="bg-[#140904] text-white py-16 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:32px_32px]" />
        <div className="relative z-10">
          <h1 className="text-[36px] md:text-[46px] text-white antialiased font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>
            Shopping Bag
          </h1>
          <p className="text-[#b89d62] text-[12px] tracking-[3px] uppercase mt-2 antialiased">
            {cartItems.length} {cartItems.length === 1 ? 'Item' : 'Items'}
          </p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-5 lg:px-10 py-12 min-h-[60vh]">
        
        {cartItems.length === 0 ? (
          /* EMPTY STATE */
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-[80px] h-[80px] bg-[#fdfbf7] rounded-full flex items-center justify-center mb-6 border border-[#ece2d3]">
              <span className="text-[#d4af37] text-[30px]">🛒</span>
            </div>
            <h2 className="text-[#1b1208] text-[28px] font-bold mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
              Your bag is empty
            </h2>
            <p className="text-[#8c7a65] mb-8">Discover our latest collections and find something you love.</p>
            <Link to="/" className="bg-[#140904] text-white px-10 py-4 uppercase tracking-[3px] text-[11px] font-bold hover:bg-[#d4af37] hover:text-[#140904] transition duration-300">
              Continue Shopping
            </Link>
          </div>
        ) : (

          /* CART CONTENT */
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            
            {/* LEFT: CART ITEMS */}
            <div className="flex-1">
              <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-[#140904] text-[#8c7a65] text-[10px] uppercase tracking-[2px] font-bold">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-3 text-right">Total</div>
              </div>

              <div className="flex flex-col">
                {cartItems.map((item, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-6 py-8 border-b border-[#ece2d3] items-center">
                    
                    {/* Product Info */}
                    <div className="col-span-1 md:col-span-6 flex gap-6">
                      <div className="w-[120px] h-[120px] bg-[#f8f6f2] flex-shrink-0 border border-[#ece2d3]">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <h3 className="text-[#1b1208] text-[16px] font-bold mb-1 leading-snug" style={{ fontFamily: '"Playfair Display", serif' }}>
                          {item.name}
                        </h3>
                        <p className="text-[#8c7a65] text-[12px] mb-2">{item.metal}</p>
                        <p className="text-[#c9a84c] font-bold text-[15px] md:hidden mb-4">₹{item.price.toLocaleString()}</p>
                        <button 
                          onClick={() => removeItem(index)}
                          className="text-[#99876f] text-[11px] tracking-[1px] uppercase hover:text-[#d4af37] transition w-fit border-b border-transparent hover:border-[#d4af37]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="col-span-1 md:col-span-3 flex md:justify-center">
                      <div className="flex items-center border border-[#ece2d3] bg-[#fdfbf7]">
                        <button onClick={() => decreaseQty(index)} className="w-10 h-10 flex items-center justify-center text-[#8c7a65] hover:text-[#140904] hover:bg-[#ece2d3] transition">
                          −
                        </button>
                        <span className="w-10 text-center text-[#140904] text-[14px] font-medium">
                          {item.qty}
                        </span>
                        <button onClick={() => increaseQty(index)} className="w-10 h-10 flex items-center justify-center text-[#8c7a65] hover:text-[#140904] hover:bg-[#ece2d3] transition">
                          +
                        </button>
                      </div>
                    </div>

                    {/* Total Price */}
                    <div className="hidden md:block col-span-3 text-right">
                      <p className="text-[#140904] font-bold text-[18px]">
                        ₹{(item.price * item.qty).toLocaleString()}
                      </p>
                    </div>

                  </div>
                ))}
              </div>

              {/* Gift Options */}
              <div className="mt-8 p-6 bg-[#fdfbf7] border border-[#ece2d3]">
                <label className="flex items-start gap-4 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#140904]"
                  />
                  <div>
                    <span className="block text-[#1b1208] text-[14px] font-bold uppercase tracking-[1px] mb-1">Add Premium Gift Wrapping (+₹250)</span>
                    <span className="block text-[#8c7a65] text-[13px]">Your order will be packed in our signature velvet box with a personalised handwritten note.</span>
                  </div>
                </label>
                
                {giftWrap && (
                  <div className="mt-4 pl-8 animate-fade-in">
                    <textarea 
                      placeholder="Enter your gift message here (optional)..."
                      className="w-full h-[80px] p-3 border border-[#ece2d3] bg-white text-[13px] outline-none focus:border-[#d4af37] resize-none"
                    ></textarea>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT: ORDER SUMMARY (Sticky) */}
            <div className="w-full lg:w-[380px]">
              <div className="bg-[#f8f6f2] border border-[#ece2d3] p-8 lg:sticky lg:top-[120px]">
                <h2 className="text-[#140904] text-[22px] font-bold border-b border-[#ece2d3] pb-4 mb-6" style={{ fontFamily: '"Playfair Display", serif' }}>
                  Order Summary
                </h2>

                <div className="space-y-4 text-[14px] mb-6">
                  <div className="flex justify-between text-[#5c5041]">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[#5c5041]">
                    <span>Estimated Shipping</span>
                    <span>{shipping === 0 ? <span className="text-[#d4af37] uppercase tracking-[1px] text-[11px] font-bold">Free</span> : `₹${shipping}`}</span>
                  </div>
                  {giftWrap && (
                    <div className="flex justify-between text-[#5c5041] animate-fade-in">
                      <span>Gift Wrapping</span>
                      <span>₹{giftWrapFee}</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-[#ece2d3] pt-6 mb-8">
                  <div className="flex justify-between items-end">
                    <span className="text-[#140904] font-bold uppercase tracking-[1px] text-[14px]">Total</span>
                    <span className="text-[#140904] font-bold text-[28px] leading-none" style={{ fontFamily: '"Playfair Display", serif' }}>
                      ₹{total.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-[#8c7a65] text-[10px] text-right mt-1 tracking-[1px] uppercase">Including all taxes</p>
                </div>

                <button className="w-full bg-[#140904] text-white py-4 uppercase tracking-[3px] text-[12px] font-bold hover:bg-[#d4af37] hover:text-[#140904] transition duration-300 flex items-center justify-center gap-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                  Secure Checkout
                </button>

                {/* Trust Badges */}
                <div className="mt-8 flex items-center justify-center gap-6 opacity-60 grayscale">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-5" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </Layout>
  );
}