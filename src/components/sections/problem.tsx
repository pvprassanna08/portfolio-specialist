import React from "react";
import { XCircle, TrendingDown, Clock, MousePointerClick } from "lucide-react";

const problems = [
  {
    title: "Leaking Funnels",
    description: "Qualified leads dropping off between inquiry and application due to friction-heavy manual processes.",
    icon: <XCircle className="text-red-500" size={24} />,
  },
  {
    title: "Slow Speed-to-Lead",
    description: "Response times measured in days instead of minutes, causing prospects to choose competitors.",
    icon: <Clock className="text-red-500" size={24} />,
  },
  {
    title: "Siloed Data",
    description: "Marketing and Admissions teams using disconnected tools with no single source of truth.",
    icon: <TrendingDown className="text-red-500" size={24} />,
  },
  {
    title: "Blind Attribution",
    description: "Inability to track which lead sources actually result in high-quality enrolled students.",
    icon: <MousePointerClick className="text-red-500" size={24} />,
  },
];

const Problem = () => {
  return (
    <section id="problem" className="py-24 px-6 bg-gray-50 dark:bg-[#050505]">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <h2 className="text-xs font-bold tracking-[0.2em] text-blue-600 uppercase mb-4">
            The Diagnosis
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Is your conversion engine <br />
            <span className="text-gray-400">stalling or broken?</span>
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            Manual processes and fragmented systems create "friction points" 
            that quietly drain your enrollment budget every single month.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {problems.map((item, index) => (
            <div 
              key={index}
              className="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-black hover:border-red-500/30 transition-all duration-300 group"
            >
              <div className="mb-4 p-3 w-fit rounded-lg bg-red-50 dark:bg-red-500/10 transition-colors group-hover:bg-red-100 dark:group-hover:bg-red-500/20">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold mb-2">{item.title}</h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;