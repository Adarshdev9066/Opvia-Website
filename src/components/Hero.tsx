"use client";

const roles = [
  "Dedicated Teams",
  "Full-Stack Developers",
  "AI Engineers",
  "Frontend Developers",
  "Backend Developers",
  "DevOps Engineers",
  "QA Engineers",
  "Data Analysts",
  "UI / UX Designers",
  "PPC Specialists",
  "Sales Development Reps",
  "Project Managers",
];

const steps = [
  { label: "Role Defined", icon: "📋", color: "bg-purple-50 border-purple-200" },
  { label: "Candidates Screened", icon: "🔍", color: "bg-yellow-50 border-yellow-200" },
  { label: "Your Hire Approved", icon: "✅", color: "bg-green-50 border-green-200" },
  { label: "Team Running", icon: "🚀", color: "bg-blue-50 border-blue-200" },
];

export default function Hero() {
  return (
    <section id="home" className="pt-24 pb-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 bg-[#F3EFFE] text-[#7C3AED] text-xs font-semibold px-4 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-[#7C3AED] rounded-full"></span>
            Hire Smarter. Scale Faster.
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-center text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight max-w-4xl mx-auto mb-6">
          Hire India&apos;s Top 2% Talent.<br />
          Build Faster. Lead From Anywhere.
        </h1>

        {/* Subtext */}
        <p className="text-center text-gray-500 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          Opvia helps startups and global businesses hire and manage dedicated teams in India with complete support across hiring, operations, payroll, compliance, scalability, transparency, infrastructure and direct growth.
        </p>

        {/* CTA */}
        <div className="flex justify-center mb-12">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors shadow-lg shadow-purple-200"
          >
            New Hire Ready In 2 Weeks →
          </a>
        </div>

        {/* Process flow */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-0 mb-14">
          {steps.map((step, i) => (
            <div key={step.label} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 border rounded-xl px-4 py-3 ${step.color}`}>
                <span className="text-xl">{step.icon}</span>
                <span className="text-sm font-semibold text-gray-800 whitespace-nowrap">{step.label}</span>
              </div>
              {i < steps.length - 1 && (
                <span className="text-gray-300 text-xl font-light hidden sm:block mx-1">→</span>
              )}
            </div>
          ))}
        </div>

        {/* Marquee */}
        <div className="overflow-hidden border-t border-b border-gray-100 py-4">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...roles, ...roles].map((role, i) => (
              <span key={i} className="inline-flex items-center gap-3 mx-4 text-sm text-gray-500 font-medium">
                <span className="text-[#7C3AED]">✦</span>
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
