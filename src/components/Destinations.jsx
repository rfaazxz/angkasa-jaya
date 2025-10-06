import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

// List destinasi lengkap dengan galeri
export const destinations = [
  {
    name: "Jakarta → Bali",
    image:
      "https://plus.unsplash.com/premium_photo-1677829177642-30def98b0963?w=500&auto=format&fit=crop&q=60",
    price: "Rp 1.600.000",
    gallery: [
      "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YmFsaXxlbnwwfHwwfHx8MA%3D%3D", // Jakarta
      "https://plus.unsplash.com/premium_photo-1661878915254-f3163e91d870?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YmFsaXxlbnwwfHwwfHx8MA%3D%3D", // Bali
      "https://images.unsplash.com/photo-1604999333679-b86d54738315?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmFsaXxlbnwwfHwwfHx8MA%3D%3D",
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGJhbGl8ZW58MHx8MHx8fDA%3D",
    ],
  },
  {
    name: "Jakarta → Surabaya",
    image:
      "https://images.unsplash.com/photo-1566176553949-872b2a73e04e?w=500&auto=format&fit=crop&q=60",
    price: "Rp 780.000",
    gallery: [
      "https://images.unsplash.com/photo-1552035191-f10bd9fbf35e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8eW9neWFrYXJ0YXxlbnwwfHwwfHx8MA%3D%3D", 
      "https://plus.unsplash.com/premium_photo-1700955004555-900a9733ee14?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8eW9neWFrYXJ0YXxlbnwwfHwwfHx8MA%3D%3D", 
      "https://images.unsplash.com/photo-1610010850404-c892d328cf86?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHlvZ3lha2FydGF8ZW58MHx8MHx8fDA%3D", 
      "https://images.unsplash.com/photo-1543874768-af0b9c4090d5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8eW9neWFrYXJ0YXxlbnwwfHwwfHx8MA%3D%3D", 
    ],
  },
  {
    name: "Lhokseumawe → jakarta",
    image:
      "https://plus.unsplash.com/premium_photo-1697730084912-1baae78c1bb3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8amFrYXJ0YXxlbnwwfHwwfHx8MA%3D%3D",
    price: "Rp 1.750.000",
    gallery: [
      "https://images.unsplash.com/photo-1562367072-fea5c7eb8748?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8amFrYXJ0YXxlbnwwfHwwfHx8MA%3D%3D",
      "https://images.unsplash.com/photo-1575864716793-49a09717eb03?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGpha2FydGF8ZW58MHx8MHx8fDA%3D",
      "https://images.unsplash.com/photo-1662808782878-941ea16adbdc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGpha2FydGF8ZW58MHx8MHx8fDA%3D",
      "https://images.unsplash.com/photo-1580229045710-e7054cb2ea5d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGpha2FydGF8ZW58MHx8MHx8fDA%3D",
    ],
  },
  {
    name: "Medan → Makassar",
    image:
      "https://images.unsplash.com/photo-1715601492348-9668e6d9ca31?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFrYXNzYXJ8ZW58MHx8MHx8fDA%3D",
    price: "Rp 2.000.000",
    gallery: [
      "https://images.unsplash.com/photo-1619248187267-67700357c0eb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bWFrYXNzYXJ8ZW58MHx8MHx8fDA%3D",
      "https://plus.unsplash.com/premium_photo-1730035378599-b3000f711b77?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWFrYXNzYXJ8ZW58MHx8MHx8fDA%3D",
      "https://images.unsplash.com/photo-1657385503989-27ff883db33f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1ha2Fzc2FyfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1563244495-8a6fdf06c445?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG1ha2Fzc2FyfGVufDB8fDB8fHww",
    ],
  },
  {
    name: "Menado → Banjarmasin",
    image:
      "https://images.unsplash.com/photo-1606444717545-7f5d882031cb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2FsaW1hbnRhbnxlbnwwfHwwfHx8MA%3D%3D",
    price: "Rp 1.400.000",
    gallery: [
      "https://plus.unsplash.com/premium_photo-1730035378599-b3000f711b77?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YmFuamFybWFzaW4lMjBpbmRvbmVzaWF8ZW58MHx8MHx8fDA%3D",
      "https://plus.unsplash.com/premium_photo-1749499938560-22c59862d722?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8YmFuamFybWFzaW4lMjBpbmRvbmVzaWF8ZW58MHx8MHx8fDA%3D",
      "https://plus.unsplash.com/premium_photo-1730035377575-67e5522b09c9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGJhbmphcm1hc2luJTIwaW5kb25lc2lhfGVufDB8fDB8fHww",
      "https://plus.unsplash.com/premium_photo-1694475528747-0fa268e4c91f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGJhbmphcm1hc2luJTIwaW5kb25lc2lhfGVufDB8fDB8fHww",
    ],
  },
  {
    name: "Padang → Jayapura",
    image:
      "https://images.unsplash.com/photo-1570789210967-2cac24afeb00?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFwdWF8ZW58MHx8MHx8fDA%3D",
    price: "Rp 3.360.000",
    gallery: [
      "https://images.unsplash.com/photo-1735541822580-dc64720d3105?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8amF5YXB1cmF8ZW58MHx8MHx8fDA%3D",
      "https://images.unsplash.com/photo-1735473274732-0228693bd88c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8amF5YXB1cmF8ZW58MHx8MHx8fDA%3D",
      "https://plus.unsplash.com/premium_photo-1697730116501-72f5749dffce?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGpheWFwdXJhfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1652380132797-68a45110b399?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8amF5YXB1cmF8ZW58MHx8MHx8fDA%3D",
    ]
  },
  // Tambahkan destinasi lainnya sesuai kebutuhan
];

export default function Destinations() {
  const itemsPerPage = 4;
  const [page, setPage] = useState(0);

  const next = () => {
    if ((page + 1) * itemsPerPage < destinations.length) setPage(page + 1);
  };

  const prev = () => {
    if (page > 0) setPage(page - 1);
  };

  const visibleDestinations = destinations.slice(
    page * itemsPerPage,
    page * itemsPerPage + itemsPerPage
  );

  return (
    <section
      id="destinations"
      className="relative py-24 bg-gradient-to-b from-sky-50 to-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto text-center px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-sky-800 mb-12"
        >
          Destinasi Populer
        </motion.h2>

        {/* Tombol Panah */}
        <button
          onClick={prev}
          disabled={page === 0}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white disabled:opacity-40 shadow-lg rounded-full p-3 backdrop-blur-sm transition-all border border-sky-200 hover:scale-110 active:scale-95"
        >
          <ArrowLeft className="text-sky-700" />
        </button>

        <button
          onClick={next}
          disabled={(page + 1) * itemsPerPage >= destinations.length}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white disabled:opacity-40 shadow-lg rounded-full p-3 backdrop-blur-sm transition-all border border-sky-200 hover:scale-110 active:scale-95"
        >
          <ArrowRight className="text-sky-700" />
        </button>

        {/* Grid Destinasi */}
        <motion.div
          key={page}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {visibleDestinations.map((dest, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-sky-100"
            >
              <Link to={`/destination/${encodeURIComponent(dest.name)}`}>
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-sky-800 mb-2">
                    {dest.name}
                  </h3>
                  <p className="text-sky-600 font-medium">{dest.price}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
