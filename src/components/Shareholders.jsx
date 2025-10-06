import { motion } from "framer-motion";

export default function Shareholders() {
  const shareholders = [
    { name: "Rafa Ikhwan", percentage: 40, color: "#0284C7" },
    { name: "Robert Budi Hartono", percentage: 25, color: "#0EA5E9" },
    { name: "Warren Buffet", percentage: 20, color: "#38BDF8" },
    { name: "Investor Lainnya", percentage: 15, color: "#7DD3FC" },
  ];

  const radius = 50;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;

  return (
    <section className="py-24 bg-white text-gray-800">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-sky-800 mb-12"
        >
          Pemegang Saham
        </motion.h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-12">
          {/* Pie Chart */}
          <div className="relative w-64 h-64">
            <svg viewBox="0 0 120 120" className="w-full h-full">
              {shareholders.map((share, i) => {
                const dashArray = (share.percentage / 100) * circumference;
                const style = {
                  stroke: share.color,
                  strokeWidth: 20,
                  strokeDasharray: `${dashArray} ${circumference - dashArray}`,
                  strokeDashoffset: offset,
                  fill: "transparent",
                  transform: "rotate(-90deg)",
                  transformOrigin: "50% 50%",
                  transition: "stroke-dashoffset 1s ease",
                };
                offset -= dashArray;
                return <circle key={i} r={radius} cx="60" cy="60" style={style} />;
              })}
            </svg>
          </div>

          {/* Shareholder List */}
          <div className="flex flex-col items-start gap-4">
            {shareholders.map((share, i) => (
              <div key={i} className="flex items-center gap-3">
                <span
                  className="w-5 h-5 rounded-full"
                  style={{ backgroundColor: share.color }}
                ></span>
                <p className="text-gray-700 font-medium">
                  {share.name}: {share.percentage}%
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
