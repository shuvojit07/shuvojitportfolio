import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function ProjectCard({ project }) {
  return (
    <div
      className="group border border-gray-700 rounded-2xl overflow-hidden
      bg-gradient-to-br from-[#0b0f16] via-[#0f172a] to-[#020617]
      transition-all duration-300
      hover:border-cyan-400 hover:-translate-y-2
      hover:shadow-[0_0_30px_#22d3ee55]"
    >
      {/* Image */}
      <div className="overflow-hidden h-48">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover
          transition-transform duration-500
          group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 text-white">
          {project.name}
        </h3>

        <p className="text-gray-400 text-sm mb-5 leading-relaxed">
          {project.description}
        </p>

        <Link
          to={`/projects/${project.id}`}
          className="inline-flex items-center gap-2
          text-cyan-400 font-medium
          hover:text-white transition"
        >
          View Details
          <FaArrowRight className="text-sm group-hover:translate-x-1 transition" />
        </Link>
      </div>
    </div>
  );
}
