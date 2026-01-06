import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaFigma,
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import { DiVisualstudio } from "react-icons/di";

const frontendSkills = [
  { name: "HTML", icon: FaHtml5, color: "text-orange-500" },
  { name: "CSS", icon: FaCss3Alt, color: "text-blue-500" },
  { name: "JavaScript", icon: FaJs, color: "text-yellow-400" },
  { name: "React", icon: FaReact, color: "text-cyan-400 animate-spin-slow" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-sky-400" },
];

const tools = [
  { name: "Git", icon: FaGitAlt, color: "text-orange-500" },
  { name: "GitHub", icon: FaGithub, color: "text-gray-300" },
  { name: "VS Code", icon: DiVisualstudio, color: "text-blue-400" },
  { name: "Figma", icon: FaFigma, color: "text-pink-400" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-gradient-to-br from-[#0b111b] via-[#111827] to-[#020617]
      text-white py-20 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-12">
          Skills
        </h2>

        {/* Frontend Card */}
        <SkillCard title="Frontend" items={frontendSkills} />

        {/* Tools Card */}
        <SkillCard title="Tools" items={tools} />
      </div>
    </section>
  );
}

function SkillCard({ title, items }) {
  return (
    <div
      className="group relative mb-10
      border border-gray-700 rounded-xl p-8
      hover:border-cyan-400 transition-all duration-300
      hover:shadow-[0_0_25px_#22d3ee55]"
    >
      {/* Floating title */}
      <div
        className="absolute -top-4 left-6 bg-[#020617]
        px-4 py-1 rounded-full border border-cyan-400"
      >
        <h3 className="text-sm font-semibold text-cyan-400">{title}</h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mt-4">
        {items.map(({ name, icon: Icon, color }) => (
          <div
            key={name}
            className="flex flex-col items-center gap-3
            border border-gray-700 rounded-lg p-4
            hover:border-cyan-400 transition"
          >
            <Icon className={`text-3xl ${color}`} />
            <p className="text-gray-300 text-sm">{name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
