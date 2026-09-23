import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FiPieChart,
  FiTarget,
  FiShield,
  FiTrendingUp,
  FiSun,
  FiMoon,
  FiUserPlus,
  FiMic,
  FiBell,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiGlobe,
  FiCode,
} from "react-icons/fi";
import useTheme from "../hooks/useTheme";

// Task 5: Social Links
const GITHUB_URL = "https://github.com/shreya-github01";
const LINKEDIN_URL = "https://www.linkedin.com/in/shreyashri52";

const Landing = () => {
  const { t } = useTranslation();
  const { isDark, toggleTheme } = useTheme();
  const [mouse, setMouse] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const move = (e) => {
      setMouse({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  const features = [
    { icon: FiPieChart, title: t("landing.feature1Title"), desc: t("landing.feature1Desc") },
    { icon: FiTarget, title: t("landing.feature2Title"), desc: t("landing.feature2Desc") },
    { icon: FiShield, title: t("landing.feature3Title"), desc: t("landing.feature3Desc") },
    { icon: FiTrendingUp, title: t("landing.feature4Title"), desc: t("landing.feature4Desc") },
  ];

  const steps = [
    { icon: FiUserPlus, title: t("landing.step1Title"), desc: t("landing.step1Desc") },
    { icon: FiMic, title: t("landing.step2Title"), desc: t("landing.step2Desc") },
    { icon: FiBell, title: t("landing.step3Title"), desc: t("landing.step3Desc") },
    { icon: FiDownload, title: t("landing.step4Title"), desc: t("landing.step4Desc") },
  ];

  const stats = [
    { value: t("landing.stat1Value"), label: t("landing.stat1Label") },
    { value: t("landing.stat2Value"), label: t("landing.stat2Label") },
    { value: t("landing.stat3Value"), label: t("landing.stat3Label") },
    { value: t("landing.stat4Value"), label: t("landing.stat4Label") },
  ];

  const whyChoose = [
    { icon: FiTrendingUp, title: t("landing.why1Title"), desc: t("landing.why1Desc") },
    { icon: FiMic, title: t("landing.why2Title"), desc: t("landing.why2Desc") },
    { icon: FiGlobe, title: t("landing.why3Title"), desc: t("landing.why3Desc") },
    { icon: FiCode, title: t("landing.why4Title"), desc: t("landing.why4Desc") },
  ];

  return (
    <div className="min-h-screen">
      {/* ---------- Header ---------- */}
      <header className="glass-nav sticky top-0 z-40">
        <div className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
          <span className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-2xl bg-gradient-to-br from-primary-600 to-money-600 text-white flex items-center justify-center shadow-glow">
              <FiPieChart size={16} />
            </span>
            <span className="text-xl font-extrabold bg-gradient-to-r from-primary-700 to-money-600 dark:from-primary-400 dark:to-money-400 bg-clip-text text-transparent">
              {t("appName")}
            </span>
          </span>
          <div className="flex items-center gap-2">
            {/* Task 5: Theme toggle available before authentication, persisted via ThemeContext (localStorage) */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-200 hover:scale-110"
              aria-label={isDark ? t("navbar.lightMode") : t("navbar.darkMode")}
              title={isDark ? t("navbar.lightMode") : t("navbar.darkMode")}
            >
              {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
            <Link to="/login" className="btn-secondary">{t("auth.login")}</Link>
            <Link to="/register" className="btn-primary">{t("landing.getStarted")}</Link>
          </div>
        </div>
      </header>

      {/* ---------- Hero ---------- */}
      <main className="max-w-6xl mx-auto px-6 pt-20 pb-24 text-center relative overflow-hidden">
        <div
          className="pointer-glow"
          style={{
            left: "50%",
            top: "50%",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[36rem] h-[36rem] bg-gradient-to-br from-primary-400/20 via-money-400/10 to-accent-400/10 rounded-full blur-3xl -z-10 animate-float-slow" />

        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-700 dark:text-primary-300 bg-primary-50/80 dark:bg-primary-950/50 backdrop-blur-md border border-primary-100 dark:border-primary-900 rounded-full px-3.5 py-1.5 mb-6 animate-fade-in-1">
          <FiPieChart size={12} /> {t("landing.tagline")}
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-slate-100 mb-5 tracking-tight leading-[1.1] animate-fade-in-2">
          {t("landing.heroTitle")} <br className="hidden md:block" />
          <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-money-600 bg-clip-text text-transparent">
            {t("landing.heroSubtitle")}
          </span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto mb-9 text-lg animate-fade-in-3">{t("landing.tagline")}</p>
        <div className="flex flex-wrap justify-center gap-4 animate-fade-in-4">
          <Link to="/register" className="btn-primary px-7 py-3.5 text-base">{t("landing.createFreeAccount")}</Link>
          <Link to="/login" className="btn-secondary px-7 py-3.5 text-base">{t("landing.haveAccount")}</Link>
        </div>

        {/* ---------- Features ---------- */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-20 text-left">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="card hover:!-translate-y-1.5 transition-all duration-300"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary-600 to-money-600 text-white shadow-glow flex items-center justify-center mb-4">
                <Icon size={18} />
              </div>
              <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-1.5">{title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* ---------- Statistics ---------- */}
      <section className="py-16 relative">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-center text-slate-800 dark:text-slate-100 text-xl font-bold mb-10">{t("landing.statsTitle")}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[FiGlobe, FiPieChart, FiShield, FiDownload].map((Icon, i) => (
              <div
                key={stats[i].label}
                className="card text-center hover:!-translate-y-1.5"
              >
                <div className="w-11 h-11 mx-auto rounded-2xl bg-gradient-to-br from-primary-600 to-money-600 shadow-glow flex items-center justify-center mb-3">
                  <Icon size={18} className="text-white" />
                </div>
                <p className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-primary-700 to-money-600 dark:from-primary-400 dark:to-money-400 bg-clip-text text-transparent">{stats[i].value}</p>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">{stats[i].label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- How It Works ---------- */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100 text-center mb-10">
          {t("landing.howItWorksTitle")}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="relative">
              <div className="card h-full hover:!-translate-y-1.5">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-600 to-money-600 text-white text-sm font-bold flex items-center justify-center shrink-0 shadow-glow">
                    {i + 1}
                  </span>
                  <Icon className="text-primary-600 dark:text-primary-400" size={20} />
                </div>
                <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-1.5">{title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Why Choose GharKharcha ---------- */}
      <section className="py-16 relative">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100 text-center mb-10">
            {t("landing.whyChooseTitle")}
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {whyChoose.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card flex gap-4 hover:!-translate-y-1.5">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary-600 to-money-600 text-white shadow-glow flex items-center justify-center shrink-0">
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-1.5">{title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section className="max-w-3xl mx-auto px-6 py-16 text-center">
        <div className="card px-6 py-12 rounded-4xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100 mb-2">
            {t("landing.contactTitle")}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">{t("landing.contactSubtitle")}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="btn-secondary flex items-center gap-2">
              <FiGithub size={16} /> {t("landing.githubLabel")}
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="btn-secondary flex items-center gap-2">
              <FiLinkedin size={16} /> {t("landing.linkedinLabel")}
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-slate-200/60 dark:border-white/10 py-10">
        <div className="max-w-6xl mx-auto px-6 grid sm:grid-cols-3 gap-8 text-sm">
          <div>
            <p className="text-lg font-bold text-primary-700 dark:text-primary-400 mb-2">{t("appName")}</p>
            <p className="text-slate-500 dark:text-slate-400">{t("landing.footerTagline")}</p>
          </div>
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-100 mb-2">{t("landing.footerProduct")}</p>
            <ul className="space-y-1.5 text-slate-500 dark:text-slate-400">
              <li><Link to="/register" className="hover:text-primary-600 dark:hover:text-primary-400">{t("landing.getStarted")}</Link></li>
              <li><Link to="/login" className="hover:text-primary-600 dark:hover:text-primary-400">{t("auth.login")}</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-100 mb-2">{t("landing.footerConnect")}</p>
            <ul className="space-y-1.5 text-slate-500 dark:text-slate-400">
              <li><a href={GITHUB_URL} target="_blank" rel="noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400">{t("landing.githubLabel")}</a></li>
              <li><a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400">{t("landing.linkedinLabel")}</a></li>
            </ul>
          </div>
        </div>
        <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-8">
          © {new Date().getFullYear()} {t("appName")}. {t("landing.footer")} {t("landing.footerRights")}
        </p>
      </footer>
    </div>
  );
};

export default Landing;
