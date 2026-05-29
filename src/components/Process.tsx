"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const tabs = [
  {
    id: "quick-hire",
    label: "Quick Hire",
    leftTitle: "We define the role and find the right people.",
    leftBody: "We start with a detailed discovery session to understand your requirements, team culture and technical needs. Our talent specialists then identify and shortlist candidates who match your exact brief — no noise, no time wasting.",
    right: {
      "Discovery Process": [
        "Role scoping and job description",
        "Salary benchmarking for Indian market",
        "Timeline and onboarding planning",
      ],
      "Candidate Screening": [
        "CV shortlisting and profile review",
        "HR and culture fit interviews",
        "Technical assessment: Round 1 & 2",
        "Minimum 3+ years relevant experience",
      ],
    },
  },
  {
    id: "managed-team",
    label: "Managed Team",
    leftTitle: "We build and run your dedicated team.",
    leftBody: "Once hired, your team is fully managed by Opvia. We handle day-to-day operations, attendance, payroll, performance management, and communications — giving you a dedicated offshore team without the overhead.",
    right: {
      "Team Management": [
        "Dedicated on-ground project manager",
        "Daily attendance and output tracking",
        "Weekly performance reports",
      ],
      "Operations Support": [
        "Payroll processing and compliance",
        "HR management and employee support",
        "Infrastructure and office management",
        "Escalation and issue resolution",
      ],
    },
  },
  {
    id: "manage-operate",
    label: "Manage & Operate",
    leftTitle: "Full-stack team operations from day one.",
    leftBody: "Opvia takes complete ownership of your team's operations. From hiring through to scaling, we ensure your offshore team performs like an in-house team — with the transparency, structure and accountability you expect.",
    right: {
      "Full Operations": [
        "End-to-end hiring and onboarding",
        "Office infrastructure and equipment",
        "Legal, tax and compliance management",
      ],
      "Scale & Grow": [
        "Team scaling support on demand",
        "Role expansion and succession planning",
        "Training and development programmes",
        "Dedicated account manager",
      ],
    },
  },
];

export default function Process() {
  const [activeTab, setActiveTab] = useState("quick-hire");
  const tab = tabs.find((t) => t.id === activeTab)!;

  return (
    <section id="process" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="flex justify-center mb-5">
          <span className="inline-flex items-center gap-2 bg-[#F3EFFE] text-[#7C3AED] text-xs font-semibold px-4 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-[#7C3AED] rounded-full"></span>
            PROCESS
          </span>
        </div>

        <h2 className="text-center text-3xl sm:text-4xl font-bold text-gray-900 mb-8 max-w-2xl mx-auto">
          From Hiring To Scaling.<br />Everything Runs Through Opvia.
        </h2>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white border border-gray-200 rounded-xl p-1 gap-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  activeTab === t.id
                    ? "bg-[#7C3AED] text-white shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-2xl p-8 sm:p-12 border border-gray-100">
          {/* Left */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{tab.leftTitle}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{tab.leftBody}</p>
          </div>

          {/* Right */}
          <div className="space-y-8">
            {Object.entries(tab.right).map(([heading, items]) => (
              <div key={heading}>
                <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">{heading}</h4>
                <ul className="space-y-2">
                  {(items as string[]).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-[#22C55E] mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
