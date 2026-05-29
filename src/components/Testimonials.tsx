const testimonials = [
  {
    quote: "From recruitment and onboarding to payroll and compliance, every stage was managed professionally. We joined a high-performing team that integrated smoothly into our workflows without disruption.",
    name: "Daniel Brooks",
    role: "Operations Director",
    initial: "D",
    color: "bg-blue-500",
  },
  {
    quote: "It felt like the outsourcing was building an extension of our business. The visibility, accountability, and operational support made it easy to grow the team. Transparency was something we didn't expect at this level.",
    name: "Michael Thompson",
    role: "CEO",
    initial: "M",
    color: "bg-green-500",
  },
  {
    quote: "Opvia helped us build a dedicated team in India without the usual complexity of offshore hiring. The teams were accountable, transparent and consistently provided excellent operational support.",
    name: "Jonas Walker",
    role: "Founder",
    initial: "J",
    color: "bg-purple-500",
  },
  {
    quote: "I loved how transparent Opvia was throughout the process. We had full access to candidate selection, clear timelines, and total confidence in the team we were working with.",
    name: "Lucas Mitchell",
    role: "CTO",
    initial: "L",
    color: "bg-orange-500",
  },
  {
    quote: "Opvia became productive, pivotal and integrated seamlessly into our business. The ongoing support — hiring, payroll, compliance and infrastructure — ensured consistent business growth.",
    name: "Elena Cruz",
    role: "Product Manager",
    initial: "E",
    color: "bg-pink-500",
  },
  {
    quote: "Building on that level made it the right choice for us. The conversation was excellent, the hiring process was structured and the ongoing support gave us confidence throughout every stage of growth.",
    name: "Simone Richardson",
    role: "Head of Growth",
    initial: "S",
    color: "bg-teal-500",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 text-center">
          Trusted By Businesses
        </h2>
        <p className="text-center text-gray-500 text-base mb-12">Building Global Teams</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-gray-50 rounded-2xl p-7 border border-gray-100 hover:border-purple-200 hover:shadow-sm transition-all flex flex-col">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed flex-grow mb-5">&ldquo;{t.quote}&rdquo;</p>

              <div className="flex items-center gap-3 mt-auto">
                <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {t.initial}
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
