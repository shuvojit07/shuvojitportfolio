import { FaUserAstronaut } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="bg-gradient-to-br
      from-[#020617] via-[#0b111b] to-[#111827]
      text-white py-20 px-6"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <div className="flex items-center gap-3 mb-10">
          <FaUserAstronaut className="text-cyan-400 text-3xl" />
          <h2 className="text-3xl md:text-4xl font-bold text-cyan-400">
            About Me
          </h2>
        </div>

        {/* Content Card */}
        <div
          className="group bg-[#020617]/80 backdrop-blur
          rounded-2xl p-8 md:p-10
          border border-gray-700
          hover:border-cyan-400
          hover:shadow-[0_0_30px_#22d3ee55]
          transition-all duration-300"
        >
          <p className="text-gray-300 leading-relaxed mb-6">
            Hello! I’m a passionate{" "}
            <span className="text-white font-medium">Frontend Developer</span>{" "}
            who enjoys building clean, responsive, and user-friendly web
            applications. My programming journey started with basic HTML and
            CSS, and over time I fell in love with JavaScript and modern
            frameworks like{" "}
            <span className="text-cyan-400 font-medium">React</span>.
          </p>

          <p className="text-gray-300 leading-relaxed mb-6">
            I love working on projects where I can combine{" "}
            <span className="text-white font-medium">design and logic</span>.
            Creating smooth user experiences, reusable components, and
            well-structured layouts gives me real satisfaction. I enjoy learning
            new technologies and continuously improving my skills.
          </p>

          <p className="text-gray-300 leading-relaxed mb-6">
            Outside of programming, I enjoy spending time on activities that
            keep me creative and active. I like playing sports, exploring new
            tech trends, watching design inspiration, and sometimes listening to
            music while coding. These hobbies help me stay focused and
            motivated.
          </p>

          <p className="text-gray-300 leading-relaxed">
            I consider myself a{" "}
            <span className="text-white font-medium">curious learner</span>,
            detail-oriented developer, and someone who enjoys solving problems.
            I’m always open to new opportunities where I can grow, collaborate,
            and contribute to meaningful projects.
          </p>
        </div>
      </div>
    </section>
  );
}
