import { useMemo, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar.jsx";
import Banner from "./components/Banner.jsx";
import Stats from "./components/Stats.jsx";
import ProductsSection from "./components/ProductsSection.jsx";
import CartSection from "./components/CartSection.jsx";
import Steps from "./components/Steps.jsx";
import Pricing from "./components/Pricing.jsx";
import CTA from "./components/CTA.jsx";
import TestimonialsFAQ from "./components/TestimonialsFAQ.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [activeSection, setActiveSection] = useState("products");
  const [cart, setCart] = useState([]);

  const totalPrice = useMemo(() => cart.reduce((total, item) => total + item.price, 0), [cart]);

  const handleAddToCart = (product) => {
    const alreadyAdded = cart.some((item) => item.id === product.id);
    if (alreadyAdded) {
      toast.warning(`${product.name} is already in your cart.`);
      return;
    }
    setCart([...cart, product]);
    toast.success(`${product.name} added to cart!`);
  };

  const handleRemoveFromCart = (id) => {
    const removedProduct = cart.find((item) => item.id === id);
    const remainingProducts = cart.filter((item) => item.id !== id);
    setCart(remainingProducts);
    toast.info(`${removedProduct.name} removed from cart.`);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.warning("Your cart is empty.");
      return;
    }
    setCart([]);
    toast.success("Checkout successful! Your cart has been cleared.");
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <ToastContainer position="top-right" autoClose={1800} />
      <Navbar cartCount={cart.length} setActiveSection={setActiveSection} />
      <Banner setActiveSection={setActiveSection} />
      <Stats />
      <ProductsSection
        cart={cart}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        handleAddToCart={handleAddToCart}
      >
        <CartSection
          cart={cart}
          totalPrice={totalPrice}
          handleRemoveFromCart={handleRemoveFromCart}
          handleCheckout={handleCheckout}
        />
      </ProductsSection>
      <Steps />
      <Pricing />
      <CTA />
      <TestimonialsFAQ />
      <Footer />
    </div>
  );
}
