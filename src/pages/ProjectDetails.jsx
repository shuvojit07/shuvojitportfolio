import { useParams, Link } from "react-router-dom";
import projects from "../data/projects";
import { FaArrowLeft, FaExternalLinkAlt, FaGithub } from "react-icons/fa";

export default function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0b0f16] via-[#0f172a] to-[#020617] text-white flex items-center justify-center">
        <p className="text-xl text-red-400">Project not found</p>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-[#0b0f16] via-[#0f172a] to-[#020617] text-white py-20 px-6">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Back */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-cyan-400 hover:text-white transition"
        >
          <FaArrowLeft />
          Back to Home
        </Link>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-cyan-400">
          {project.name}
        </h1>

        {/* Image */}
        <div className="border border-gray-700 rounded-2xl overflow-hidden shadow-lg">
          <img
            src={project.image}
            alt={project.name}
            className="w-full object-cover"
          />
        </div>

        {/* Description */}
        <p className="text-gray-300 text-lg leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-cyan-400">
            Tech Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((item, index) => (
              <span
                key={index}
                className="px-3 py-1 text-sm rounded-full
                bg-cyan-400/10 text-cyan-400"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-4">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2
              px-5 py-2.5 rounded-lg
              bg-cyan-400 text-black font-medium
              hover:bg-cyan-300 transition"
            >
              <FaExternalLinkAlt />
              Live Demo
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2
              px-5 py-2.5 rounded-lg
              border border-gray-600 text-gray-300
              hover:border-cyan-400 hover:text-cyan-400 transition"
            >
              <FaGithub />
              GitHub
            </a>
          )}
        </div>

        {/* Challenges */}
        <div className="border border-gray-700 rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-3 text-cyan-400">
            Challenges
          </h3>
          <p className="text-gray-300 leading-relaxed">{project.challenges}</p>
        </div>

        {/* Future Improvements */}
        <div className="border border-gray-700 rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-3 text-cyan-400">
            Future Improvements
          </h3>
          <p className="text-gray-300 leading-relaxed">{project.future}</p>
        </div>
      </div>
    </section>
  );
}
