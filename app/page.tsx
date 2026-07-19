import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] text-white">
        <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <h1 className="text-5xl font-extrabold md:text-7xl">
            Hi, I&apos;m <span className="text-blue-500">Desmond</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-gray-300">
            I build modern, fast, and responsive websites that help businesses
            grow online.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700">
              View My Work
            </button>

            <button className="rounded-lg border border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-black">
              Contact Me
            </button>
          </div>
        </section>
      </main>
    </>
  );
}