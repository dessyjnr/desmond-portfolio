const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Git & GitHub",
  "Linux",
  "Cybersecurity",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-6 py-24 text-white"
    >
      <h2 className="text-4xl font-bold">
        My <span className="text-blue-500">Skills</span>
      </h2>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {skills.map((skill) => (
          <div
            key={skill}
            className="rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-lg transition hover:-translate-y-2 hover:border-blue-500"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}