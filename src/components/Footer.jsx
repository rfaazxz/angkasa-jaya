import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-sky-900 text-white pt-12 pb-6 relative">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-8">
        {/* Logo & About */}
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-bold text-white">Angkasa Jaya Airlines</h2>
          <p className="text-gray-300 max-w-xs">
            Terbang lebih tinggi bersama layanan terbaik kami. Dapatkan info promo dan berita terbaru.
          </p>
          <div className="flex gap-4 mt-2">
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="#"
              className="bg-white/10 p-2 rounded-full"
            >
              <FaFacebookF />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="#"
              className="bg-white/10 p-2 rounded-full"
            >
              <FaTwitter />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="#"
              className="bg-white/10 p-2 rounded-full"
            >
              <FaInstagram />
            </motion.a>
          </div>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xl font-semibold">Newsletter</h3>
          <p className="text-gray-300">
            Masukkan email Anda untuk mendapatkan update promo terbaru:
          </p>
          <form
            action="http://localhost:5000/save-email"
            method="POST"
            className="flex gap-2"
          >
            <input
              type="email"
              name="email"
              placeholder="email@domain.com"
              required
              className="px-4 py-2 rounded-l-full w-full text-gray-900 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-sky-600 hover:bg-sky-700 text-white px-6 py-2 rounded-r-full font-medium transition-all"
            >
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* Footer bottom */}
      <div className="mt-12 border-t border-white/20 pt-6 text-center text-gray-300 text-sm">
        &copy; {new Date().getFullYear()} Angkasa Jaya Airlines. All rights reserved.
      </div>
    </footer>
  );
}
