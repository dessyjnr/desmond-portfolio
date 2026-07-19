"use client";

import Image from "next/image";

const projects = [
  {
    title: "Desmond Portfolio",
    description:
      "A modern personal portfolio showcasing my web development journey and cybersecurity interests.",
    image: "/portfolio.png",
    tech: [
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
    ],
    github:
      "https://github.com/dessyjnr/desmond-portfolio",
    demo:
      "https://desmond-portfolio-wine.vercel.app",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-24 text-white"
    >
      <h2 className="text-4xl font-bold">
        My <span className="text-blue-500">Projects</span>
      </h2>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.title}
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg transition hover:-translate-y-2 hover:border-blue-500"
          >
            <Image
              src={project.image}
              alt={project.title}
              width={800}
              height={450}
              className="h-56 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold">
                {project.title}
              </h3>

              <p className="mt-3 text-gray-300">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-blue-500/20 px-3 py-1 text-sm text-blue-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  className="rounded-lg border border-white px-5 py-2 transition hover:bg-white hover:text-black"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  className="rounded-lg bg-blue-600 px-5 py-2 transition hover:bg-blue-700"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}