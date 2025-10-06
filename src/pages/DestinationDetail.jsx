import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { destinations } from "../components/Destinations";
import { useState } from "react";
import jsPDF from "jspdf";

export default function DestinationDetail() {
  const { name } = useParams();
  const destination = destinations.find((d) => d.name === decodeURIComponent(name));

  const [showModal, setShowModal] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [ticketGenerated, setTicketGenerated] = useState(false);
  const [passengerName, setPassengerName] = useState("");

  if (!destination)
    return <div className="text-center py-24">Destinasi tidak ditemukan</div>;

  const schedules = ["08:00 WIB", "12:00 WIB", "16:00 WIB", "20:00 WIB"];

  const generateTicket = () => {
    const doc = new jsPDF();
    doc.text(`Ticket - ${destination.name}`, 20, 20);
    doc.text(`Jadwal Keberangkatan: ${selectedSchedule}`, 20, 30);
    doc.text(`Penumpang: ${passengerName || "Nama Anda"}`, 20, 40);
    doc.save("ticket.pdf");
  };

  return (
    <section className="min-h-screen bg-white text-gray-800 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/"
          className="inline-block mb-8 text-sky-600 font-semibold hover:underline"
        >
          ← Kembali
        </Link>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold text-sky-800 mb-6"
        >
          {destination.name}
        </motion.h2>

        {/* Galeri */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {destination.gallery.map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt={`Gallery ${i + 1}`}
              className="w-full h-48 object-cover rounded-xl shadow-md cursor-pointer hover:scale-105 transition-all"
              whileHover={{ scale: 1.05 }}
            />
          ))}
        </div>

        {/* Tombol beli tiket */}
        <button
          onClick={() => setShowModal(true)}
          className="bg-sky-600 text-white px-6 py-3 rounded-full font-medium shadow-lg hover:bg-sky-700 transition-all mb-6"
        >
          Beli Tiket
        </button>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-lg relative"
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 font-bold"
              >
                ✕
              </button>
              <h3 className="text-xl font-semibold text-sky-800 mb-4">
                Pilih Jadwal & Masukkan Nama
              </h3>

              {/* Input Nama */}
              <input
                type="text"
                placeholder="Nama Penumpang"
                value={passengerName}
                onChange={(e) => setPassengerName(e.target.value)}
                className="w-full px-4 py-2 border border-sky-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />

              {/* Pilihan Jadwal */}
              <div className="flex flex-wrap gap-3 mb-4">
                {schedules.map((time, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedSchedule(time)}
                    className={`px-4 py-2 rounded-full border transition-all ${
                      selectedSchedule === time
                        ? "bg-sky-600 text-white border-sky-600"
                        : "bg-white border-sky-300 hover:bg-sky-100"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>

              {selectedSchedule && passengerName && (
                <button
                  onClick={() => {
                    setTicketGenerated(true);
                    setShowModal(false);
                  }}
                  className="bg-green-600 text-white px-6 py-2 rounded-full font-medium shadow-lg hover:bg-green-700 transition-all"
                >
                  Konfirmasi
                </button>
              )}
              {!passengerName && <p className="text-red-500 mt-2">Masukkan nama penumpang terlebih dahulu</p>}
            </motion.div>
          </div>
        )}

        {/* Tiket */}
        {ticketGenerated && selectedSchedule && passengerName && (
          <div className="mt-6 p-6 bg-white rounded-xl shadow-lg border border-gray-200">
            <h4 className="text-xl font-semibold text-sky-800 mb-2">
              Ticket Anda
            </h4>
            <p className="text-gray-700 mb-1">Destinasi: {destination.name}</p>
            <p className="text-gray-700 mb-1">Jadwal: {selectedSchedule}</p>
            <p className="text-gray-700 mb-4">Penumpang: {passengerName}</p>
            <button
              onClick={generateTicket}
              className="bg-sky-600 text-white px-6 py-2 rounded-full font-medium shadow-lg hover:bg-sky-700 transition-all"
            >
              Download Ticket
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
