import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-white to-sky-50 flex flex-col items-center overflow-hidden"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6">
        {/* Gambar di kiri */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative w-full md:w-1/2 flex justify-center"
        >
          <div className="absolute -z-10 w-80 h-80 bg-sky-200/50 blur-3xl rounded-full top-10 left-10"></div>
          <img
            src="https://images.unsplash.com/photo-1559268950-2d7ceb2efa3a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YWlycGxhbmV8ZW58MHx8MHx8fDA%3D"
            alt="Pesawat Angkasa Jaya"
            className="rounded-2xl shadow-2xl w-[90%] md:w-[85%] object-cover"
          />
        </motion.div>

        {/* Teks di kanan */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-sky-800 mb-4">
            Tentang <span className="text-sky-600">Angkasa Jaya Airlines</span>
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            <span className="font-semibold text-sky-700">Angkasa Jaya Airlines</span> lahir
            dengan misi menghubungkan seluruh penjuru nusantara melalui penerbangan
            modern, aman, dan tepat waktu.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            Kami didukung armada terbaru, kru berpengalaman, serta layanan ramah dan efisien.
            Setiap perjalanan dirancang agar Anda menikmati kenyamanan terbaik dari lepas
            landas hingga mendarat.
          </p>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href="#services"
            className="inline-block bg-sky-600 text-white px-6 py-3 rounded-full font-medium shadow-lg hover:bg-sky-700 transition-all"
          >
            Pelajari Lebih Lanjut
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
