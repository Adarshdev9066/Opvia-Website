import { Check, X } from "lucide-react";

const roles = [
  {
    title: "Frontend Developer",
    tags: ["Remote-Ready", "Full-Time"],
    range: "£1,800 – £2,300",
    img: "FE",
    color: "bg-blue-100",
  },
  {
    title: "Backend Developer",
    tags: ["Remote-Ready", "Full-Time"],
    range: "£2,000 – £2,600",
    img: "BE",
    color: "bg-green-100",
  },
  {
    title: "QA Engineer",
    tags: ["Remote-Ready", "Full-Time"],
    range: "£1,400 – £1,900",
    img: "QA",
    color: "bg-yellow-100",
  },
  {
    title: "UI / UX Designer",
    tags: ["Remote-Ready", "Full-Time"],
    range: "£1,200 – £1,600",
    img: "UX",
    color: "bg-pink-100",
  },
  {
    title: "PPC Specialist",
    tags: ["Remote-Ready", "Full-Time"],
    range: "£1,750 – £2,850",
    img: "PPC",
    color: "bg-orange-100",
  },
  {
    title: "Sales Development Rep",
    tags: ["Remote-Ready", "Full-Time"],
    range: "£1,400 – £2,400",
    img: "SDR",
    color: "bg-purple-100",
  },
];

const tableRows = [
  { feature: "Team payroll & screening", basic: true, standard: true, enterprise: true },
  { feature: "Dedicated office infrastructure", basic: false, standard: true, enterprise: true },
  { feature: "On-ground operations support", basic: false, standard: true, enterprise: true },
  { feature: "Project manager", basic: false, standard: false, enterprise: true },
  { feature: "Full 8-hour structured workday", basic: true, standard: true, enterprise: true },
  { feature: "Slack and managed comms", basic: true, standard: true, enterprise: true },
  { feature: "Security systems", basic: false, standard: false, enterprise: true },
];

function Tick({ val }: { val: boolean }) {
  return val ? (
    <Check className="w-5 h-5 text-[#22C55E] mx-auto" />
  ) : (
    <X className="w-5 h-5 text-red-400 mx-auto" />
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 text-center">
          Build Your Team. Know The Investment.
        </h2>
        <p className="text-center text-gray-500 text-base mb-12">
          Transparent pricing for every role — no surprises.
        </p>

        {/* Role cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {roles.map((role) => (
            <div key={role.title} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md hover:border-purple-200 transition-all group">
              {/* Image placeholder */}
              <div className={`h-36 ${role.color} flex items-center justify-center`}>
                <span className="text-4xl font-black text-white/60">{role.img}</span>
              </div>
              <div className="p-6">
                {/* Tags */}
                <div className="flex gap-2 mb-3 flex-wrap">
                  {role.tags.map((tag) => (
                    <span key={tag} className="text-xs font-medium bg-[#F3EFFE] text-[#7C3AED] px-2.5 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-3">{role.title}</h3>
                <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">PAYROLL / MONTH</div>
                <div className="text-xl font-bold text-gray-900">{role.range}</div>
                <a
                  href="#contact"
                  className="mt-4 block text-center bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
                >
                  Hire This Role →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left px-6 py-4 text-sm font-bold text-gray-900 w-1/2">Feature</th>
                  <th className="text-center px-6 py-4 text-sm font-bold text-gray-900">Basic</th>
                  <th className="text-center px-6 py-4 text-sm font-bold text-[#7C3AED] bg-[#F9F5FF]">Standard</th>
                  <th className="text-center px-6 py-4 text-sm font-bold text-gray-900">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-6 py-4 text-sm text-gray-700">{row.feature}</td>
                    <td className="px-6 py-4 text-center"><Tick val={row.basic} /></td>
                    <td className="px-6 py-4 text-center bg-[#F9F5FF]"><Tick val={row.standard} /></td>
                    <td className="px-6 py-4 text-center"><Tick val={row.enterprise} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
