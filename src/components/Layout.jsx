// components/Layout.jsx
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div className="relative min-h-screen bg-[#f7f4ee] overflow-x-hidden">
      <Navbar />
      
      {/* This is where the specific page content will be injected */}
      <main>
        {children}
      </main>

      <Footer />
    </div>
  );
}