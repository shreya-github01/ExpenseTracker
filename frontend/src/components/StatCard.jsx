import React from "react";

const StatCard = ({ label, value, icon: Icon, accent = "text-primary-600" }) => {
  const isNegative = accent.includes("red");
  return (
    <div className="card flex items-center gap-4 group">
      {Icon && (
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-white shadow-glow
            transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3
            ${isNegative ? "bg-gradient-to-br from-red-500 to-red-600" : "bg-gradient-to-br from-primary-600 to-money-600"}`}
        >
          <Icon size={20} />
        </div>
      )}
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">{label}</p>
        <p className={`text-xl font-bold tracking-tight truncate ${isNegative ? "text-red-600 dark:text-red-400" : "text-slate-800 dark:text-slate-100"}`}>
          {value}
        </p>
      </div>
    </div>
  );
};

export default StatCard;
