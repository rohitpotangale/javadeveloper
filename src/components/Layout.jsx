import { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "./Footer";

export default function Layout({ children, overlay }) {
const [open, setOpen] = useState(false);

return ( <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#020617] to-black text-white">

  {/* NAVBAR */}
  <div className="flex justify-between items-center px-4 py-3 border-b border-white/10">

    <Link to="/" className="font-bold">
      JavaDev ⚡
    </Link>

    {/* HAMBURGER */}
    <button
      className="md:hidden flex flex-col gap-1"
      onClick={() => setOpen(true)}
    >
      <span className="w-6 h-0.5 bg-white"></span>
      <span className="w-6 h-0.5 bg-white"></span>
      <span className="w-6 h-0.5 bg-white"></span>
    </button>

    {/* DESKTOP MENU */}
    <div className="hidden md:flex gap-4 text-sm text-gray-300">
      <Link to="/json-to-java">JSON</Link>
      <Link to="/pojo-generator">POJO</Link>
      <Link to="/yaml-generator">YAML</Link>
      <Link to="/regex-tester">Regex</Link>
      <Link to="/interview">Interview</Link>
    </div>
  </div>

  {/* 🔥 OVERLAY */}
  {open && (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
      onClick={() => setOpen(false)}
    ></div>
  )}

  {/* 🔥 SLIDE MENU */}
  <div
    className={`fixed top-0 left-0 h-full w-64 bg-[#020617] border-r border-white/10 z-50 transform transition-transform duration-300
    ${open ? "translate-x-0" : "-translate-x-full"}`}
  >

    {/* CLOSE BUTTON */}
    <div className="flex justify-between items-center px-4 py-4 border-b border-white/10">
      <span className="font-bold">Menu</span>
      <button onClick={() => setOpen(false)}>✖</button>
    </div>

    {/* MENU ITEMS */}
    <div className="flex flex-col gap-4 px-4 py-4 text-gray-300">

      <Link onClick={() => setOpen(false)} to="/json-to-java">
        JSON → Java
      </Link>

      <Link onClick={() => setOpen(false)} to="/pojo-generator">
        POJO Generator
      </Link>

      <Link onClick={() => setOpen(false)} to="/yaml-generator">
        YAML Generator
      </Link>

      <Link onClick={() => setOpen(false)} to="/regex-tester">
        Regex Tester
      </Link>

      <Link onClick={() => setOpen(false)} to="/interview">
        Interview Questions
      </Link>

    </div>
  </div>

  {/* HERO */}
  <div className={`text-center mt-6 px-4 ${overlay}`}>
    <h1 className="text-2xl md:text-5xl font-bold">
      Build Faster. Debug Smarter.
    </h1>
  </div>

  {/* CONTENT */}
  <div className="max-w-4xl mx-auto mt-6 px-3 md:px-4">
    <div className="bg-white/5 border border-white/10 rounded-xl p-4 md:p-6">
      {children}
    </div>
  </div>

  <Footer />
</div>

);
}
