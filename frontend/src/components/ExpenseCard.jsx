import React from "react";
import { useTranslation } from "react-i18next";
import { FiEdit2, FiTrash2, FiRepeat } from "react-icons/fi";
import { CATEGORY_COLORS } from "../constants/categories";
import { translateCategory, translatePaymentMethod } from "../utils/translateOptions";

const ExpenseCard = ({ expense, onEdit, onDelete }) => {
  const { t, i18n } = useTranslation();
  const color = CATEGORY_COLORS[expense.category] || "#94a3b8";
  const frequencyLabel = t(`forms.${expense.recurringFrequency}`, { defaultValue: expense.recurringFrequency });

  return (
    <div className="card flex items-center justify-between gap-4 group hover:!translate-x-1">
      <div className="flex items-center gap-3.5 min-w-0">
        <span
          className="w-11 h-11 rounded-2xl shrink-0 flex items-center justify-center text-white font-bold text-sm shadow-sm transition-transform duration-300 group-hover:scale-105"
          style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)` }}
        >
          {expense.category?.charAt(0) || "•"}
        </span>
        <div className="min-w-0">
          <p className="font-semibold text-slate-800 dark:text-slate-100 truncate flex items-center gap-2">
            {expense.title}
            {expense.isRecurring && (
              <span
                className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wide text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-950/60 px-2 py-0.5 rounded-full shrink-0"
                title={`${t("common.recurringPrefix")}: ${frequencyLabel}`}
              >
                <FiRepeat size={10} /> {frequencyLabel}
              </span>
            )}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {translateCategory(t, expense.category)} • {translatePaymentMethod(t, expense.paymentMethod)} •{" "}
            {new Date(expense.date).toLocaleDateString("en-IN")}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <span className="font-bold text-slate-800 dark:text-slate-100 tabular-nums">₹{expense.amount.toLocaleString("en-IN")}</span>
        <button
          onClick={() => onEdit(expense)}
          className="p-2 rounded-full text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-950/50 dark:hover:text-primary-400 transition-all duration-200 hover:scale-110"
          aria-label={t("common.editExpenseAria")}
        >
          <FiEdit2 size={16} />
        </button>
        <button
          onClick={() => onDelete(expense._id)}
          className="p-2 rounded-full text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-all duration-200 hover:scale-110"
          aria-label={t("common.deleteExpenseAria")}
        >
          <FiTrash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default ExpenseCard;
