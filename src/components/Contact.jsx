import { FaEnvelope, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-gradient-to-br
      from-[#0b0f16] via-[#0f172a] to-[#020617]
      text-white py-20 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-12">
          Contact Me
        </h2>

        <div className="space-y-6">
          {/* Email */}
          <div
            className="group flex items-center gap-4
            border border-gray-700 rounded-xl p-6
            hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee55]
            transition-all duration-300"
          >
            <div className="p-3 rounded-full border border-cyan-400">
              <FaEnvelope className="text-cyan-400 text-xl" />
            </div>

            <p className="text-gray-300 text-lg">
              Email:{" "}
              <a
                href="mailto:Shuvojittikader@gmail.com"
                className="text-cyan-400 hover:underline"
              >
                Shuvojittikader@gmail.com
              </a>
            </p>
          </div>

          {/* Phone */}
          <div
            className="group flex items-center gap-4
            border border-gray-700 rounded-xl p-6
            hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee55]
            transition-all duration-300"
          >
            <div className="p-3 rounded-full border border-cyan-400">
              <FaPhoneAlt className="text-cyan-400 text-xl" />
            </div>

            <p className="text-gray-300 text-lg">Phone: +880 1879 183554</p>
          </div>

          {/* WhatsApp */}
          <div
            className="group flex items-center gap-4
            border border-gray-700 rounded-xl p-6
            hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee55]
            transition-all duration-300"
          >
            <div className="p-3 rounded-full border border-cyan-400">
              <FaWhatsapp className="text-cyan-400 text-xl" />
            </div>

            <p className="text-gray-300 text-lg">WhatsApp: +880 1581 866550</p>
          </div>
        </div>
      </div>
    </section>
  );
}
