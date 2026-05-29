import { DollarSign, Clock, Settings } from "lucide-react";

const cards = [
  {
    icon: <DollarSign className="w-6 h-6 text-[#7C3AED]" />,
    title: "60–70% lower costs. Same quality. Full commitment.",
    body: "Build high-performing teams in India at dramatically lower costs without compromising quality. Our talent is experienced, committed and fully dedicated to your business.",
  },
  {
    icon: <Clock className="w-6 h-6 text-[#7C3AED]" />,
    title: "Full 8-hour days. Real offices. Your schedule.",
    body: "Your team works structured 8-hour days from professional offices aligned with your timezone, with full visibility into hours, attendance and output.",
  },
  {
    icon: <Settings className="w-6 h-6 text-[#7C3AED]" />,
    title: "We manage growth. We manage operations.",
    body: "We handle payroll, HR, compliance, infrastructure and day-to-day management so you can focus entirely on your business and vision.",
  },
];

export default function WhyOpvia() {
  return (
    <section id="why-opvia" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="flex justify-center mb-5">
          <span className="inline-flex items-center gap-2 bg-[#F3EFFE] text-[#7C3AED] text-xs font-semibold px-4 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-[#7C3AED] rounded-full"></span>
            WHY OPVIA
          </span>
        </div>

        <h2 className="text-center text-3xl sm:text-4xl font-bold text-gray-900 mb-4 max-w-2xl mx-auto">
          Offshore Hiring Was Broken.<br />We Fixed Every Part Of It.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {cards.map((card) => (
            <div key={card.title} className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-purple-200 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-[#F3EFFE] rounded-xl flex items-center justify-center mb-5">
                {card.icon}
              </div>
              <h3 className="text-gray-900 font-bold text-lg mb-3 leading-snug">{card.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
