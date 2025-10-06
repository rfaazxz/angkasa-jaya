import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home" className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-sky-100/80 via-white/80 to-sky-50/80 overflow-hidden"
    >
      {/* Background image */}
      <img
        src="https://plus.unsplash.com/premium_photo-1661962354730-cda54fa4f9f1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8YWlycGxhbmV8ZW58MHx8MHx8fDA%3D"
        alt="Background langit"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />

      {/* Overlay gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-sky-100/60 to-white/90"></div>

      {/* Floating soft shapes */}
      <div className="absolute top-0 left-[-10%] w-96 h-96 bg-sky-300/40 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-400/30 rounded-full blur-3xl animate-pulse delay-700"></div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative text-center px-6 z-10"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-sky-900 leading-tight mb-4 drop-shadow-md">
          Terbang Bersama <br />
          <span className="text-sky-600">Angkasa Jaya Airlines</span>
        </h1>

        <p className="text-gray-700 text-lg md:text-xl max-w-xl mx-auto mb-8 drop-shadow-sm">
          Nikmati pengalaman terbang modern, aman, dan nyaman ke seluruh penjuru nusantara.
        </p>

        <div className="flex justify-center gap-4">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href="#book"
            className="flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-full font-medium shadow-lg transition-all"
          >
            Pesan Sekarang <ArrowRight size={18} />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href="#explore"
            className="border border-sky-600 text-sky-700 px-6 py-3 rounded-full font-medium hover:bg-sky-50 transition-all"
          >
            Jelajahi Rute
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
