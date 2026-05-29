const quickLinks = ["Home", "Services", "How It Works", "About Us", "Why Opvia", "Pricing"];
const quickHrefs = ["#home", "#services", "#process", "#about", "#why-opvia", "#pricing"];
const legal = ["Privacy Policy", "Terms of Service", "Cookie Policy"];
const candidates = ["Apply for a Role", "Candidate FAQs"];

export default function Footer() {
  return (
    <footer className="bg-[#0F0F0F] text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-1 mb-3">
              <span className="text-[#7C3AED] font-bold text-lg">✦</span>
              <span className="text-xl font-bold text-white tracking-tight">Opvia</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Your offshore team. Fully managed. From hiring to operations, Opvia handles everything so you can focus on growth.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, i) => (
                <li key={link}>
                  <a href={quickHrefs[i]} className="text-sm text-gray-500 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Get In Touch</h4>
            <ul className="space-y-2">
              <li>
                <a href="mailto:contact@opvia.in" className="text-sm text-gray-500 hover:text-white transition-colors">
                  contact@opvia.in
                </a>
              </li>
              <li>
                <a href="#contact" className="text-sm text-gray-500 hover:text-white transition-colors">
                  Schedule a Call
                </a>
              </li>
            </ul>

            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 mt-6">Legal</h4>
            <ul className="space-y-2">
              {legal.map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Candidates */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Candidates</h4>
            <ul className="space-y-2">
              {candidates.map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">© 2024 Opvia. All rights reserved.</p>
          <p className="text-xs text-gray-600">Powered by <span className="text-gray-500">Novara Consult</span></p>
        </div>
      </div>
    </footer>
  );
}
