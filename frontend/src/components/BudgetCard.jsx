import React from "react";
import { useTranslation } from "react-i18next";

const BudgetCard = ({ monthlyBudget, budgetUsed, budgetRemaining, budgetPercentage }) => {
  const { t } = useTranslation();
  const pct = Math.min(budgetPercentage, 100);
  const barGradient =
    budgetPercentage >= 100
      ? "from-red-500 to-red-600"
      : budgetPercentage >= 90
      ? "from-orange-400 to-orange-500"
      : budgetPercentage >= 80
      ? "from-accent-400 to-accent-500"
      : "from-primary-500 to-money-500";

  return (
    <div className="card">
      <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-3">{t("budget.monthlyBudget")}</h3>
      <div className="flex items-end justify-between mb-3">
        <span className="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 tabular-nums">
          ₹{budgetUsed.toLocaleString("en-IN")}
        </span>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {t("common.of")} ₹{monthlyBudget.toLocaleString("en-IN")}
        </span>
      </div>
      <div className="w-full bg-slate-100 dark:bg-white/10 rounded-full h-3 mb-2.5 overflow-hidden">
        <div
          className={`h-3 rounded-full bg-gradient-to-r ${barGradient} transition-all duration-700 ease-smooth`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className={`text-xs font-medium ${budgetRemaining < 0 ? "text-red-600 dark:text-red-400" : "text-slate-500 dark:text-slate-400"}`}>
        {budgetRemaining < 0
          ? `${t("budget.overBudget")} ₹${Math.abs(budgetRemaining).toLocaleString("en-IN")}`
          : `₹${budgetRemaining.toLocaleString("en-IN")} ${t("budget.remaining")} (${Math.round(budgetPercentage)}% ${t("budget.used")})`}
      </p>
    </div>
  );
};

export default BudgetCard;
