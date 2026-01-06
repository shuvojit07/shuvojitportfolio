import { FaGraduationCap } from "react-icons/fa";

export default function Education() {
  return (
    <section
      id="education"
      className="bg-gradient-to-br from-[#020617] via-[#0b111b] to-[#111827]
      text-white py-20 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-12">
          Education
        </h2>

        <div
          className="group relative border border-gray-700 rounded-xl p-8
          hover:border-cyan-400 transition-all duration-300
          hover:shadow-[0_0_25px_#22d3ee55]"
        >
          {/* Icon */}
          <div
            className="absolute -top-6 left-6 bg-[#020617]
            border border-cyan-400 rounded-full p-3
            group-hover:scale-110 transition"
          >
            <FaGraduationCap className="text-cyan-400 text-2xl" />
          </div>

          {/* Content */}
          <div className="space-y-3 mt-4">
            <h3 className="text-xl font-semibold text-white">
              Bachelor of Mathematics
            </h3>

            <p className="text-gray-300">National University</p>

            <p className="text-gray-400 text-sm">2020 – 2025</p>
          </div>
        </div>
      </div>
    </section>
  );
}
