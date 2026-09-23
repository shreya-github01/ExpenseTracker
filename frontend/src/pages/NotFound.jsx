import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const NotFound = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center relative overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary-400/15 rounded-full blur-3xl animate-float-slow" />
      <div className="card relative animate-slide-up px-10 py-12">
        <h1 className="text-7xl font-extrabold bg-gradient-to-r from-primary-600 to-money-600 dark:from-primary-400 dark:to-money-400 bg-clip-text text-transparent mb-3">404</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-6">{t("notFound.message")}</p>
        <Link to="/dashboard" className="btn-primary">{t("notFound.goToDashboard")}</Link>
      </div>
    </div>
  );
};

export default NotFound;
