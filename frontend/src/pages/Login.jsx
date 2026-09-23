import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useAuth from "../hooks/useAuth";
import PasswordInput from "../components/PasswordInput";

const Login = () => {
  const { t } = useTranslation();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setServerError("");
    setLoading(true);
    try {
      await login(data);
      navigate("/dashboard");
    } catch (err) {
      setServerError(err.response?.data?.message || t("auth.loginFailed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-primary-400/20 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-money-400/20 rounded-full blur-3xl animate-float-slow" style={{ animationDelay: "2s" }} />

      <div className="card w-full max-w-md relative animate-slide-up">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-primary-600 to-money-600 shadow-glow flex items-center justify-center mb-4">
          <span className="text-white text-xl font-extrabold">₹</span>
        </div>
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-primary-700 to-money-600 dark:from-primary-400 dark:to-money-400 bg-clip-text text-transparent text-center mb-1">{t("appName")}</h1>
        <p className="text-center text-slate-500 dark:text-slate-400 text-sm mb-6">{t("auth.loginTitle")}</p>

        {serverError && (
          <p className="bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-300 text-sm rounded-lg px-3 py-2 mb-4">{serverError}</p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div>
            <label htmlFor="login-email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {t("auth.email")}
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              className="input-field mt-1"
              placeholder="you@example.com"
              {...register("email", { required: t("auth.emailRequired") })}
            />
            {errors.email && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="login-password" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {t("auth.password")}
            </label>
            <PasswordInput
              id="login-password"
              autoComplete="current-password"
              placeholder={t("auth.passwordPlaceholder")}
              {...register("password", { required: t("auth.passwordRequired") })}
            />
            {errors.password && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.password.message}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? t("auth.loggingIn") : t("auth.login")}
          </button>
        </form>

        <p className="text-sm text-slate-500 dark:text-slate-400 text-center mt-5">
          {t("auth.noAccount")}{" "}
          <Link to="/register" className="text-primary-600 dark:text-primary-400 font-medium">{t("auth.createAccount")}</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
