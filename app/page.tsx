"use client";

import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import About from "./components/about";
import Skills from "./components/skills";
import Projects from "./public/projects";
import contact from "./components/contacts";
import Contact from "./components/contacts";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="relative min-h-screen overflow-hidden bg-[#050816] text-white">

        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/30 blur-[120px] animate-pulse" />
        </div>

        <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
              <motion.h1
             initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-extrabold md:text-7xl"
  >
            Hi, I'm <span className="text-blue-500">Desmond</span>
           </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg text-gray-300"
  >
            I build modern, fast, and responsive websites that help businesses grow online.
            </motion.p>

            <motion.div
            initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 flex gap-4"
  >
   <button className="rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:scale-105 hover:bg-blue-700">
      View My Work
    </button>

    <button className="rounded-lg border border-white px-6 py-3 font-semibold transition hover:scale-105 hover:bg-white hover:text-black">
      Contact Me
    </button>
  </motion.div>
</section>
    <About />
    <Skills />
    <Projects />
    <Contact />
    <Footer />
      </main>
    </>
  );
}