import React from "react";
import { FiAlertTriangle, FiAlertOctagon } from "react-icons/fi";
import { useTranslation } from "react-i18next";

// Feature 3: Budget Alerts - warns at 80%, 90%, and shows a hard red warning at 100%+
const BudgetAlert = ({ percentage, monthlyBudget }) => {
  const { t } = useTranslation();

  if (!monthlyBudget || monthlyBudget <= 0 || percentage < 80) return null;

  const exceeded = percentage >= 100;
  const danger = percentage >= 90;

  const styles = exceeded
    ? "bg-red-50/80 dark:bg-red-950/50 border-red-200/80 dark:border-red-800/60 text-red-700 dark:text-red-300"
    : danger
    ? "bg-orange-50/80 dark:bg-orange-950/50 border-orange-200/80 dark:border-orange-800/60 text-orange-700 dark:text-orange-300"
    : "bg-accent-50/80 dark:bg-accent-900/40 border-accent-200/80 dark:border-accent-800/60 text-accent-700 dark:text-accent-300";

  const message = exceeded
    ? t("alerts.exceeded")
    : danger
    ? t("alerts.warning90")
    : t("alerts.warning80");

  const Icon = exceeded ? FiAlertOctagon : FiAlertTriangle;

  return (
    <div className={`flex items-center gap-3 backdrop-blur-md border rounded-2xl px-4 py-3.5 mb-6 animate-fade-in-1 ${styles}`}>
      <Icon size={20} className="shrink-0" />
      <p className="text-sm font-semibold">
        {message} ({Math.round(percentage)}%)
      </p>
    </div>
  );
};

export default BudgetAlert;
