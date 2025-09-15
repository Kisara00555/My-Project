import { motion } from "framer-motion";

// ✅ Hero Component with neon orbs and glowing button
function Hero() {
  const handleScroll = (e) => {
    e.preventDefault();
    document.querySelector("#products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center overflow-hidden bg-black">
      {/* 🔥 Animated neon orbs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-3xl animate-pulse top-10 left-10"></div>
        <div className="absolute w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl animate-spin-slow bottom-10 right-10"></div>
      </div>

      {/* ✨ Foreground content */}
      <div className="relative z-10 px-6">
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold mb-6 text-cyan-400 drop-shadow-lg"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Level Up Your Gear
        </motion.h1>
        <motion.p
          className="text-lg md:text-2xl max-w-2xl mb-8 text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Discover the best gaming accessories built for performance and style.
        </motion.p>

        {/* 🚀 Glowing "Explore Gear" Button */}
        <motion.a
          href="#products"
          onClick={handleScroll}
          className="relative px-8 py-3 rounded-full text-lg font-semibold transition-all overflow-hidden group"
          whileHover={{ scale: 1.1 }}
        >
          <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full blur opacity-70 group-hover:opacity-100 animate-pulse"></span>
          <span className="relative z-10 text-white">Explore Gear</span>
        </motion.a>
      </div>
    </section>
  );
}

// ✅ Main App
export default function App() {
  return (
    <>
      <Hero />

      {/* Products Section */}
      <section
        id="products"
        className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center p-10"
      >
        <h2 className="text-4xl font-bold mb-6 text-cyan-400">Our Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-5xl">
          {/* Sample product cards */}
          <div className="bg-neutral-900 p-6 rounded-xl shadow-lg hover:scale-105 transition">
            <img
              src="https://placehold.co/400x300?text=Keyboard"
              alt="Gaming Keyboard"
              className="rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold">Gaming Keyboard</h3>
            <p className="text-gray-400">RGB Mechanical Keyboard</p>
          </div>
          <div className="bg-neutral-900 p-6 rounded-xl shadow-lg hover:scale-105 transition">
            <img
              src="https://placehold.co/400x300?text=Headset"
              alt="Gaming Headset"
              className="rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold">Gaming Headset</h3>
            <p className="text-gray-400">Surround Sound with Mic</p>
          </div>
          <div className="bg-neutral-900 p-6 rounded-xl shadow-lg hover:scale-105 transition">
            <img
              src="https://placehold.co/400x300?text=Mouse"
              alt="Gaming Mouse"
              className="rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold">Gaming Mouse</h3>
            <p className="text-gray-400">High DPI Precision Sensor</p>
          </div>
        </div>
      </section>
    </>
  );
}
