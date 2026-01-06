import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  // section scroll handler
  const goToSection = (id) => {
    setOpen(false);
    navigate("/");

    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const linkClass = ({ isActive }) =>
    `transition ${
      isActive ? "text-cyan-400" : "text-gray-300 hover:text-cyan-400"
    }`;

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-gradient-to-br from-[#0b0f16] via-[#0f172a] to-[#020617 border-b border-gray-800">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <NavLink
          to="/"
          onClick={() => {
            document
              .getElementById("home")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <img
            className="w-28 h-10 cursor-pointer"
            src="../../assets/shuvojit-logo.png"
            alt="Logo"
          />
        </NavLink>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">
          <li>
            <NavLink
  to="/"
  className={linkClass}
  onClick={() => {
    document
      .getElementById("home")
      ?.scrollIntoView({ behavior: "smooth" });
  }}
>
  Home
</NavLink>

          </li>
          <li>
            <button
              onClick={() => goToSection("about")}
              className="text-gray-300 hover:text-cyan-400"
            >
              About
            </button>
          </li>
          <li>
            <button
              onClick={() => goToSection("skills")}
              className="text-gray-300 hover:text-cyan-400"
            >
              Skills
            </button>
          </li>
          <li>
            <button
              onClick={() => goToSection("projects")}
              className="text-gray-300 hover:text-cyan-400"
            >
              Projects
            </button>
          </li>
          <li>
            <button
              onClick={() => goToSection("contact")}
              className="text-gray-300 hover:text-cyan-400"
            >
              Contact
            </button>
          </li>
        </ul>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-black border-t border-gray-800 transition-all duration-300 overflow-hidden
        ${open ? "max-h-96 py-6" : "max-h-0 py-0"}`}
      >
        <ul className="px-6 space-y-4">
          <li>
            <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className={linkClass}
            >
              Home
            </NavLink>
          </li>
          <li>
            <button
              onClick={() => goToSection("about")}
              className="text-gray-300"
            >
              About
            </button>
          </li>
          <li>
            <button
              onClick={() => goToSection("skills")}
              className="text-gray-300"
            >
              Skills
            </button>
          </li>
          <li>
            <button
              onClick={() => goToSection("projects")}
              className="text-gray-300"
            >
              Projects
            </button>
          </li>
          <li>
            <button
              onClick={() => goToSection("contact")}
              className="text-gray-300"
            >
              Contact
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
