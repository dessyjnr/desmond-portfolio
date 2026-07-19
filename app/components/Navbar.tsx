"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto mt-4 max-w-6xl rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">

        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-white"
          >
            Desmond<span className="text-blue-500">.</span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden gap-8 md:flex">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-gray-300 transition hover:text-blue-400"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <button className="hidden rounded-lg bg-blue-600 px-5 py-2 font-semibold transition hover:bg-blue-700 md:block">
            Hire Me
          </button>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="text-white md:hidden"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="mt-6 flex flex-col gap-5 md:hidden">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-gray-300 transition hover:text-blue-400"
              >
                {link.name}
              </a>
            ))}

            <button className="rounded-lg bg-blue-600 px-5 py-2 font-semibold hover:bg-blue-700">
              Hire Me
            </button>
          </div>
        )}

      </nav>
    </header>
  );
}