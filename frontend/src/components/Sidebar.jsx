import React from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FiGrid,
  FiList,
  FiPlusCircle,
  FiPieChart,
  FiTarget,
  FiUser,
  FiX,
} from "react-icons/fi";

const Sidebar = ({ open, onClose }) => {
  const { t } = useTranslation();

  const links = [
    { to: "/dashboard", label: t("sidebar.dashboard"), icon: FiGrid },
    { to: "/expenses", label: t("sidebar.expenses"), icon: FiList },
    { to: "/expenses/add", label: t("sidebar.addExpense"), icon: FiPlusCircle },
    { to: "/budget", label: t("sidebar.budget"), icon: FiTarget },
    { to: "/reports", label: t("sidebar.reports"), icon: FiPieChart },
    { to: "/profile", label: t("sidebar.profile"), icon: FiUser },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-20 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed md:sticky md:top-[88px] top-0 left-0 h-full md:h-[calc(100vh-104px)] w-72 md:w-64
          glass-sidebar rounded-none md:rounded-3xl z-30
          transform transition-transform duration-300 ease-smooth
          ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
          md:my-0 flex flex-col`}
      >
        <div className="flex items-center justify-between p-5 md:hidden">
          <span className="font-extrabold text-lg bg-gradient-to-r from-primary-600 to-money-600 bg-clip-text text-transparent">
            {t("appName")}
          </span>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/10">
            <FiX size={20} className="text-slate-500 dark:text-slate-300" />
          </button>
        </div>
        <nav className="px-4 py-5 space-y-1.5 overflow-y-auto">
          {links.map(({ to, label, icon: Icon }, i) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/expenses"}
              onClick={onClose}
              style={{ animationDelay: `${i * 40}ms` }}
              className={({ isActive }) =>
                `nav-link animate-fade-in-1 ${isActive ? "nav-link-active" : ""}`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto p-5 hidden md:block">
          <div className="rounded-2xl bg-gradient-to-br from-primary-600 via-primary-600 to-money-600 p-4 text-white shadow-glow flex items-center gap-3">
            <FiPieChart size={22} className="shrink-0 opacity-90" />
            <p className="text-sm font-semibold leading-snug">{t("appName")}</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
