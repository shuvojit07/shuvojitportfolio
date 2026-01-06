import { FaBriefcase } from "react-icons/fa";

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-gradient-to-br from-[#0c101f] via-[#121a2e] to-[#020618]
      text-white py-20 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-12">
          Experience
        </h2>

        <div
          className="group relative border border-gray-700 rounded-xl p-8
          hover:border-cyan-400 transition-all duration-300
          hover:shadow-[0_0_25px_#22d3ee55]"
        >
          {/* Icon */}
          <div
            className="absolute -top-6 left-6 bg-[#020618]
            border border-cyan-400 rounded-full p-3
            group-hover:scale-110 transition"
          >
            <FaBriefcase className="text-cyan-400 text-2xl" />
          </div>

          {/* Content */}
          <div className="space-y-4 mt-4">
            <h3 className="text-xl font-semibold text-white">
              Frontend Developer{" "}
              <span className="text-gray-400">(Fresher)</span>
            </h3>

            <p className="text-gray-300 leading-relaxed">
              Currently focusing on building real-world projects using
              <span className="text-cyan-400 font-medium"> React</span>,
              <span className="text-cyan-400 font-medium"> Tailwind CSS</span>,
              and modern frontend tools. Emphasis on clean UI, responsiveness,
              and performance.
            </p>

            <p className="text-gray-400 text-sm">
              Open to internships, junior frontend roles, and freelance
              opportunities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
