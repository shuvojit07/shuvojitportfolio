import { FaGithub, FaLinkedinIn, FaHeart } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="bg-gradient-to-br
      from-[#0b0f16] via-[#0f172a] to-[#020617]
      border-t border-gray-700
      text-gray-400 py-10 px-6"
    >
      <div
        className="max-w-7xl mx-auto
        flex flex-col md:flex-row
        items-center justify-between gap-6"
      >
        {/* Left */}
        <p className="text-sm text-center md:text-left">
          © {new Date().getFullYear()}{" "}
          <span className="text-cyan-400 font-medium">Shuvo</span>. All rights
          reserved.
        </p>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a
            href="https://github.com/shuvojit07"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full border border-gray-700
            hover:border-cyan-400 hover:text-cyan-400
            transition-all duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https:/www.linkedin.com/in/shuvojit-tikader/"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full border border-gray-700
            hover:border-cyan-400 hover:text-cyan-400
            transition-all duration-300"
          >
            <FaLinkedinIn />
          </a>
        </div>

        {/* Right */}
        <p className="text-sm flex items-center gap-1">
          Built with React & Tailwind CSS
          <FaHeart className="text-red-500 animate-pulse" />
        </p>
      </div>
    </footer>
  );
}
