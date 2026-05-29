const stats = [
  { value: "50+", label: "Opvia Alumni" },
  { value: "250+", label: "Hiring Hours" },
  { value: "95%", label: "Retention Rate" },
  { value: "7+", label: "Office Networks" },
];

export default function Stats() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-gray-700 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto text-center mb-14">
          Opvia helps global businesses build and manage dedicated teams in India with complete support across hiring, operations, payroll, compliance, scalability, transparency, infrastructure and long-term growth.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-gray-900 mb-2">{s.value}</div>
              <div className="text-sm text-gray-500 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
