"use client";

import Link from "next/link";

const links = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-white"
        >
          Desmond<span className="text-blue-500">.</span>
        </Link>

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

        <button className="rounded-lg bg-blue-600 px-5 py-2 font-semibold transition hover:bg-blue-700">
          Hire Me
        </button>
      </nav>
    </header>
  );
}