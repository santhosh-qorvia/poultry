import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Commitment from "./components/Commitment";
import Specialties from "./components/Specialties";
import Products from "./components/Products";
import Knowledge from "./components/Knowledge";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
       <Commitment />
      <Specialties />
      
      <Products />
      <Knowledge />
      
    <Footer />
    </div>
  );
}
