import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMenu, FiLogOut, FiUser, FiSun, FiMoon, FiGlobe, FiPieChart } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import useAuth from "../hooks/useAuth";
import useTheme from "../hooks/useTheme";
import NotificationBell from "./NotificationBell";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "pa", label: "ਪੰਜਾਬੀ" },
  { code: "bn", label: "বাংলা" },
  { code: "gu", label: "ગુજરાતી" },
  { code: "kn", label: "ಕನ್ನಡ" },
];

const Navbar = ({ onMenuClick }) => {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    setLangOpen(false);
  };

  return (
    <header className="glass-nav sticky top-0 z-40">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 max-w-[1400px] mx-auto">
        <div className="flex items-center gap-3">
          <button
            className="md:hidden p-2 -ml-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            onClick={onMenuClick}
            aria-label={t("common.toggleMenuAria")}
          >
            <FiMenu size={22} />
          </button>
          <Link to="/dashboard" className="flex items-center gap-2 group">
            <span className="w-9 h-9 rounded-2xl bg-gradient-to-br from-primary-600 to-money-600 text-white flex items-center justify-center shadow-glow shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
              <FiPieChart size={18} />
            </span>
            <span className="text-lg sm:text-xl font-extrabold bg-gradient-to-r from-primary-700 to-money-600 dark:from-primary-400 dark:to-money-400 bg-clip-text text-transparent">
              {t("appName")}
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Task 4: Notification Bell */}
          <NotificationBell />

          {/* Feature 7: Dark Mode toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-200 hover:scale-110"
            aria-label={isDark ? t("navbar.lightMode") : t("navbar.darkMode")}
            title={isDark ? t("navbar.lightMode") : t("navbar.darkMode")}
          >
            {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

          {/* Feature 2: Language selector */}
          <div className="relative">
            <button
              onClick={() => setLangOpen((v) => !v)}
              className="p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 flex items-center gap-1 transition-all duration-200"
              aria-label={t("navbar.language")}
              title={t("navbar.language")}
            >
              <FiGlobe size={18} />
              <span className="hidden sm:inline text-xs font-semibold uppercase">{i18n.language}</span>
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-40 max-h-72 overflow-y-auto glass-panel rounded-2xl shadow-glass-lg py-1.5 z-30 animate-fade-in-1">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className={`w-full text-left px-4 py-2 text-sm rounded-xl mx-1 my-0.5 transition-colors hover:bg-primary-50 dark:hover:bg-white/10 ${
                      i18n.language === lang.code
                        ? "text-primary-600 dark:text-primary-400 font-semibold"
                        : "text-slate-700 dark:text-slate-200"
                    }`}
                    style={{ width: "calc(100% - 0.5rem)" }}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              className="flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-full text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-200"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-500 to-money-500 text-white flex items-center justify-center text-xs font-bold shrink-0">
                {user?.name?.charAt(0)?.toUpperCase() || <FiUser size={14} />}
              </span>
              <span className="hidden sm:inline text-sm font-semibold">{user?.name}</span>
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-44 glass-panel rounded-2xl shadow-glass-lg py-1.5 animate-fade-in-1">
                <Link
                  to="/profile"
                  className="block mx-1 my-0.5 px-3 py-2 text-sm rounded-xl text-slate-700 dark:text-slate-200 hover:bg-primary-50 dark:hover:bg-white/10 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {t("navbar.profile")}
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-[calc(100%-0.5rem)] mx-1 my-0.5 text-left flex items-center gap-2 px-3 py-2 text-sm rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                >
                  <FiLogOut size={14} /> {t("navbar.logout")}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
