export default function BottomCTA() {
  return (
    <section className="py-24 bg-[#0F0F0F]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4 leading-tight">
          Build Your Team.<br />Know The Investment.
        </h2>
        <p className="text-gray-400 text-base sm:text-lg mb-10">
          From hiring to operations — Opvia handles everything.
        </p>
        <a
          href="#pricing"
          className="inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold px-8 py-4 rounded-xl text-sm transition-colors shadow-lg shadow-purple-900/40"
        >
          Start Hiring Today →
        </a>
      </div>
    </section>
  );
}
