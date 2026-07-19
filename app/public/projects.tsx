const projects = [
  {
    title: "Personal Portfolio",
    description:
      "A modern responsive portfolio website built with Next.js, Tailwind CSS, and animations.",
    tech: "Next.js • Tailwind CSS • Framer Motion",
  },
  {
    title: "Cybersecurity Lab",
    description:
      "A learning environment where I practice Linux, networking, and security concepts.",
    tech: "Linux • Networking • Security",
  },
  {
    title: "Web Application",
    description:
      "A responsive web application focused on clean UI and good user experience.",
    tech: "React • JavaScript • APIs",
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

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg transition hover:-translate-y-2 hover:border-blue-500"
          >
            <h3 className="text-2xl font-semibold">
              {project.title}
            </h3>

            <p className="mt-4 text-gray-300">
              {project.description}
            </p>

            <p className="mt-4 text-sm text-blue-400">
              {project.tech}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}