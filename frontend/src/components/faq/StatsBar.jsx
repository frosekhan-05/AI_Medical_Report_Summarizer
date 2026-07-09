import React from 'react';
import { FileText, Brain, ShieldCheck, Hospital } from 'lucide-react';

const StatsBar = () => {
  const stats = [
    { icon: <FileText size={20} />, label: "1000+ Reports Summarized" },
    { icon: <Brain size={20} />, label: "AI-Powered Analysis" },
    { icon: <ShieldCheck size={20} />, label: "Secure Processing" },
    { icon: <Hospital size={20} />, label: "Instant Results" }
  ];

  return (
    <div className="row g-3 mb-5 justify-content-center">
      {stats.map((stat, index) => (
        <div key={index} className="col-12 col-sm-6 col-md-3">
          <div className="bg-dark border border-secondary rounded-3 p-3 d-flex align-items-center justify-content-center gap-2 text-info text-center h-100 shadow-sm">
            <span className="flex-shrink-0 text-primary">{stat.icon}</span>
            <span className="fw-semibold small text-light">{stat.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
