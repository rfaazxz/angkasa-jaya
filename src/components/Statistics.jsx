import { motion } from "framer-motion";
import CountUp from "react-countup";

export default function Statistics() {
  const stats = [
    { label: "Penerbangan", value: 1520 },
    { label: "Rute", value: 85 },
    { label: "Pelanggan Terbang", value: 23000 },
    { label: "Armada Pesawat", value: 25 },
  ];

  return (
    <section className="py-24 bg-sky-50 text-gray-800">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-sky-800 mb-12"
        >
          Statistik Perusahaan
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center"
            >
              <h3 className="text-3xl font-bold text-sky-600 mb-2">
                <CountUp end={stat.value} duration={2} separator="," />
              </h3>
              <p className="text-gray-700 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
