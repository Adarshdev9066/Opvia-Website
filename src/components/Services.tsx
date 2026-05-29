import { Building2, Users, UserCheck, FileText, Clock, Repeat } from "lucide-react";

const services = [
  {
    icon: <Building2 className="w-6 h-6 text-[#7C3AED]" />,
    title: "Dedicated Office Infrastructure",
    desc: "Fully equipped office space, high-speed internet, and a professional environment for your team in India.",
  },
  {
    icon: <Users className="w-6 h-6 text-[#7C3AED]" />,
    title: "Talent Acquisition & Screening",
    desc: "End-to-end hiring with CV screening, interviews, technical assessments and thorough background checks.",
  },
  {
    icon: <UserCheck className="w-6 h-6 text-[#7C3AED]" />,
    title: "On-Ground Project Manager",
    desc: "A dedicated manager who oversees daily operations, attendance, output and team communication.",
  },
  {
    icon: <FileText className="w-6 h-6 text-[#7C3AED]" />,
    title: "HR, Payroll & Full Compliance",
    desc: "We manage contracts, payroll processing, taxes, and full legal compliance across India.",
  },
  {
    icon: <Clock className="w-6 h-6 text-[#7C3AED]" />,
    title: "Full 8-Hour Structured Workday",
    desc: "Your team works defined hours in a professional setting with attendance and productivity tracking.",
  },
  {
    icon: <Repeat className="w-6 h-6 text-[#7C3AED]" />,
    title: "Flexible Hiring Models",
    desc: "Scale up or down with monthly rolling contracts. No long-term lock-ins or hidden penalties.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="flex justify-center mb-5">
          <span className="inline-flex items-center gap-2 bg-[#F3EFFE] text-[#7C3AED] text-xs font-semibold px-4 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-[#7C3AED] rounded-full"></span>
            SERVICES
          </span>
        </div>

        <h2 className="text-center text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          Everything Your Team Needs.
        </h2>
        <p className="text-center text-gray-500 text-base mb-12">
          Opvia handles the infrastructure. You handle the output.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-gray-50 rounded-2xl p-7 border border-gray-100 hover:border-purple-200 hover:bg-[#F9F5FF] hover:shadow-sm transition-all group"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-5 shadow-sm group-hover:bg-[#F3EFFE] transition-colors">
                {s.icon}
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
