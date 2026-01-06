import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-12 min-h-screen bg-gradient-to-br from-[#0b0f16] via-[#0f172a] to-[#020617] text-white overflow-hidden"
    >
      {/* ===== Background radial glow ===== */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,#1e293b,transparent_40%)]"></div>

      {/* ===== Floating background dots ===== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(14)].map((_, i) => (
          <span
            key={i}
            className="absolute w-2 h-2 bg-cyan-400/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${8 + i}s`,
            }}
          />
        ))}
      </div>

      {/* ===== Main content ===== */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 items-center gap-12">
        {/* ===== LEFT CONTENT ===== */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <p className="uppercase tracking-widest text-md text-cyan-400 mb-2">
            Welcome
          </p>

          <p className="text-gray-400 text-2xl mb-4">Frontend Developer</p>

          <motion.h1
            className="text-4xl lg:text-6xl font-bold leading-tight"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.08,
                },
              },
            }}
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="block"
            >
              Hi, I’m
            </motion.span>

            <span className="text-cyan-400 flex">
              {/* First name */}
              {"Shuvojit".split("").map((char, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  {char}
                </motion.span>
              ))}

              {/* Space between first and last name */}
              <span className="mx-1">&nbsp;</span>

              {/* Last name */}
              {"Tikader".split("").map((char, i) => (
                <motion.span
                  key={i + 100} // key must be unique
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          <p className="mt-6 text-gray-400 max-w-md">
            I build modern, responsive, and user-friendly web interfaces with a
            strong focus on clean UI and smooth user experience.
          </p>

          {/* Resume */}
          <motion.a
            href="../../assets/ShuvojitCV.pdf"
            download
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="inline-block mt-8 px-6 py-3 border border-cyan-400
            text-cyan-400 rounded hover:bg-cyan-400 hover:text-black transition"
          >
            Download Resume
          </motion.a>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="flex gap-6 mt-10 text-gray-400 text-xl"
          >
            <a
              href="https://github.com/shuvojit07"
              className="hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/shuvojit-tikader/"
              className="hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </a>
            {/* <a className="hover:text-cyan-400 transition">
              <FaEnvelope />
            </a> */}
          </motion.div>
        </motion.div>

        {/* ===== RIGHT IMAGE ===== */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="relative hidden lg:flex justify-end"
        >
          {/* Glow */}
          <div className="absolute inset-0 blur-3xl bg-cyan-400/20 rounded-full"></div>

          {/* Image wrapper */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-72 h-72 rounded-full overflow-hidden
            border border-cyan-400/40
            shadow-[0_0_60px_rgba(34,211,238,0.25)]"
          >
            <img
              src="../../assets/Gemini_Generated_Image_naw8sunaw8sunaw8.png"
              alt="profile"
              className="w-full h-full object-cover grayscale
              hover:grayscale-0 transition duration-500"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* ===== Vertical text ===== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute -left-6 top-1/2 -translate-y-1/2 rotate-[-90deg]
        text-xs tracking-widest text-gray-500 hidden lg:block"
      >
        DESIGNER · FRONTEND DEVELOPER
      </motion.div>
    </section>
  );
}
