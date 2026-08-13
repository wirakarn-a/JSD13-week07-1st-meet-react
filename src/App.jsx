import NavBar from "./components/์NavBar";
import HeroSection from "./components/HeroSection";
import ProductsGallery from "./components/ProductsGallery";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="flex flex-col justify-center items-center bg-red-500 w-full">
      <NavBar />
      <HeroSection />
      <ProductsGallery />
      <Footer />
    </div>
  );
}