export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-6 py-24 text-white"
    >
      <h2 className="text-4xl font-bold">
        Contact <span className="text-blue-500">Me</span>
      </h2>

      <p className="mt-6 text-gray-300">
        Have a project or opportunity? Feel free to reach out.
      </p>

      <form className="mt-10 max-w-xl space-y-5">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full rounded-lg border border-white/10 bg-white/5 p-4 text-white outline-none focus:border-blue-500"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full rounded-lg border border-white/10 bg-white/5 p-4 text-white outline-none focus:border-blue-500"
        />

        <textarea
          placeholder="Your Message"
          rows={5}
          className="w-full rounded-lg border border-white/10 bg-white/5 p-4 text-white outline-none focus:border-blue-500"
        />

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}