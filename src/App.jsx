import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import ProductsGallery from "./components/ProductsGallery";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-red-500 selection:text-white">
      
      {/* Responsive Design (Phone, Tablet, Desktop) */}
      <div className="bg-slate-800/80 border-b border-slate-700/50 py-1.5 px-4 text-center text-xs font-mono">
        <span className="inline-block md:hidden text-emerald-400 font-semibold"></span>
        <span className="hidden md:inline lg:hidden text-amber-400 font-semibold"></span>
        <span className="hidden lg:inline text-cyan-400 font-semibold"></span>
      </div>

      <NavBar />
      <main className="flex-1">
        <HeroSection />
        <ProductsGallery />
      </main>
      <Footer />
    </div>
  );
}