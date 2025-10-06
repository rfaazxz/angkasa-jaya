import { motion } from "framer-motion";
import { PlaneTakeoff, Clock, ShieldCheck } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <PlaneTakeoff size={36} className="text-sky-600" />,
      title: "Jaringan Luas",
      desc: "Terbang ke lebih dari 50 destinasi domestik dan internasional dengan konektivitas terbaik di Indonesia.",
    },
    {
      icon: <Clock size={36} className="text-sky-600" />,
      title: "Tepat Waktu",
      desc: "Kami menjaga ketepatan waktu keberangkatan dan kedatangan Anda dengan sistem operasional yang efisien.",
    },
    {
      icon: <ShieldCheck size={36} className="text-sky-600" />,
      title: "Keamanan Terjamin",
      desc: "Setiap penerbangan kami dilengkapi standar keselamatan tinggi dan kru profesional bersertifikat.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-sky-50 to-white text-gray-800">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto text-center px-6"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-sky-800 mb-6">
          Layanan Kami
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-16">
          Angkasa Jaya Airlines berkomitmen memberikan layanan terbaik — dari reservasi hingga penerbangan, semua demi kenyamanan Anda.
        </p>

        {/* Card Layanan */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 border border-sky-100"
            >
              <div className="flex justify-center mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-sky-700 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
