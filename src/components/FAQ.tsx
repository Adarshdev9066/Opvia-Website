"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How is Opvia different from a recruitment agency?",
    a: "Unlike a recruitment agency, Opvia doesn't just find candidates and disappear. We build and manage your team end-to-end — handling office infrastructure, payroll, HR, compliance, and day-to-day operations. You get a dedicated team without the complexity of setting up in India yourself.",
  },
  {
    q: "Are the team members dedicated exclusively to our business?",
    a: "Yes. Every team member we hire is 100% dedicated to your business. They work full 8-hour days exclusively for you, from a professional office environment, aligned to your timezone and processes.",
  },
  {
    q: "Where do the employees work from?",
    a: "Your team works from Opvia's managed offices in India. These are fully equipped, professional workspaces with high-speed internet, attendance systems, and on-ground management.",
  },
  {
    q: "Can we interview candidates before hiring?",
    a: "Absolutely. You'll be involved in the final interview rounds. We handle the initial screening, CV shortlisting, and technical assessments — then you meet and approve the final candidates.",
  },
  {
    q: "What types of roles can Opvia help us hire?",
    a: "We support a wide range of roles including frontend and backend developers, QA engineers, UI/UX designers, PPC specialists, sales development representatives, data analysts, and more. If you have a specific requirement, we'll scope it for you.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <span className="inline-flex items-center gap-2 bg-[#F3EFFE] text-[#7C3AED] text-xs font-semibold px-4 py-1.5 rounded-full mb-5">
              <span className="w-1.5 h-1.5 bg-[#7C3AED] rounded-full"></span>
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              Get clear answers about how Opvia works, what&apos;s included and how we support your team from day one.
            </p>
            <a
              href="mailto:contact@opvia.in"
              className="inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
            >
              Get Started →
            </a>
          </div>

          {/* Right – accordion */}
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-sm font-semibold text-gray-900 pr-4">{faq.q}</span>
                  {open === i ? (
                    <Minus className="w-4 h-4 text-[#7C3AED] flex-shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {open === i && (
                  <div className="px-6 pb-4">
                    <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
