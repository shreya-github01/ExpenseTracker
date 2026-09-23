import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useAuth from "../hooks/useAuth";
import PasswordInput from "../components/PasswordInput";
import PasswordStrengthChecklist from "../components/PasswordStrengthChecklist";
import { isPasswordValid } from "../utils/passwordPolicy";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Register = () => {
  const { t } = useTranslation();
  const { register, handleSubmit, watch, formState: { errors } } = useForm({ mode: "onChange" });
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const password = watch("password", "");
  const passwordPolicyMet = isPasswordValid(password);

  const onSubmit = async (data) => {
    setServerError("");
    setLoading(true);
    try {
      const { confirmPassword, ...payload } = data;
      await registerUser(payload);
      navigate("/dashboard");
    } catch (err) {
      setServerError(err.response?.data?.message || t("auth.registerFailed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-accent-400/20 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-primary-400/20 rounded-full blur-3xl animate-float-slow" style={{ animationDelay: "2s" }} />

      <div className="card w-full max-w-md relative animate-slide-up">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-primary-600 to-money-600 shadow-glow flex items-center justify-center mb-4">
          <span className="text-white text-xl font-extrabold">₹</span>
        </div>
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-primary-700 to-money-600 dark:from-primary-400 dark:to-money-400 bg-clip-text text-transparent text-center mb-1">{t("appName")}</h1>
        <p className="text-center text-slate-500 dark:text-slate-400 text-sm mb-6">{t("auth.registerTitle")}</p>

        {serverError && (
          <p className="bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-300 text-sm rounded-lg px-3 py-2 mb-4">{serverError}</p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div>
            <label htmlFor="register-name" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {t("auth.fullName")}
            </label>
            <input
              id="register-name"
              type="text"
              autoComplete="name"
              className="input-field mt-1"
              placeholder="Ramesh Kumar"
              {...register("name", {
                required: t("auth.nameRequired"),
                minLength: { value: 2, message: t("auth.nameMinLength") },
              })}
            />
            {errors.name && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="register-email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {t("auth.email")}
            </label>
            <input
              id="register-email"
              type="email"
              autoComplete="email"
              className="input-field mt-1"
              placeholder="you@example.com"
              {...register("email", {
                required: t("auth.emailRequired"),
                pattern: { value: EMAIL_PATTERN, message: t("auth.emailInvalid") },
              })}
            />
            {errors.email && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="register-password" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {t("auth.password")}
            </label>
            <PasswordInput
              id="register-password"
              autoComplete="new-password"
              placeholder={t("auth.passwordPlaceholder")}
              {...register("password", {
                required: t("auth.passwordRequired"),
                validate: (value) => isPasswordValid(value) || t("auth.passwordPolicyNotMet"),
              })}
            />
            <PasswordStrengthChecklist password={password} />
            {errors.password && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.password.message}</p>}
          </div>

          <div>
            <label htmlFor="register-confirm-password" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {t("auth.confirmPassword")}
            </label>
            <PasswordInput
              id="register-confirm-password"
              autoComplete="new-password"
              placeholder={t("auth.confirmPasswordPlaceholder")}
              {...register("confirmPassword", {
                required: t("auth.confirmPasswordRequired"),
                validate: (value) => value === password || t("auth.passwordMismatch"),
              })}
            />
            {errors.confirmPassword && (
              <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || !passwordPolicyMet}
            title={!passwordPolicyMet ? t("auth.passwordPolicyNotMet") : undefined}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? t("auth.creatingAccount") : t("auth.createAccount")}
          </button>
        </form>

        <p className="text-sm text-slate-500 dark:text-slate-400 text-center mt-5">
          {t("auth.haveAccount")}{" "}
          <Link to="/login" className="text-primary-600 dark:text-primary-400 font-medium">{t("auth.login")}</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
