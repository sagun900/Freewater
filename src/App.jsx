import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Advertise from "./pages/Advertise";
import Distribute from "./pages/Distribute";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Book from "./pages/Book.jsx";
import { useEffect, useState } from "react";
import drinkWater from "./assets/drink_water.avif";

function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

function App() {
  const location = useLocation();
  const [showDialog, setShowDialog] = useState(true);

  useEffect(() => {
    setShowDialog(true);
  }, []);

  const isDistributePage = location.pathname === "/distribute";

  return (
    <div>
      <Navbar />
      {/* Dialogue box */}
      {showDialog && (
        <div className="fixed inset-0 flex items-start justify-center bg-gray-300/80 z-[9999] overflow-auto">
          <div className="relative bg-blue-100 p-6 sm:p-8 shadow-2xl text-center w-[90%] max-w-[600px] mt-16 mb-10">
            <button
              onClick={() => setShowDialog(false)}
              className="absolute top-3 right-4 text-3xl text-gray-700 hover:text-black z-[10000] cursor-pointer"
            >
              ✕
            </button>
            <h2 className="text-2xl mb-4 mt-3">
              Do you think water and food should be free? Please support our mission and start your own free water or food project.
            </h2>
            <p className="text-lg mb-6">
              Order a copy of our new ebook. It's a step-by-step guide for starting game-changing projects in your community.
            </p>
            <img src={drinkWater} alt="Drink Water" className="w-40 sm:w-56 mx-auto mb-6" />
            <button
              onClick={() => setShowDialog(false)}
              className="bg-black text-white px-8 py-2 hover:bg-gray-800"
            >
              Get your copy
            </button>
          </div>
        </div>
      )}

      <main className={`${isDistributePage ? "" : "lg:px-50"}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<Book />} />
          <Route path="/advertise" element={<Advertise />} />
          <Route path="/distribute" element={<Distribute />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default AppWrapper;
