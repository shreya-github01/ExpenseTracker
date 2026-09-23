import React from "react";
import { FaMicrophone, FaStop } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const SpeechButton = ({ listening, transcript, error, supported, onStart, onStop }) => {
  const { t } = useTranslation();

  return (
    <div className="mb-5">
      {!listening ? (
        <button
          type="button"
          onClick={onStart}
          disabled={supported === false}
          className="w-full bg-gradient-to-r from-primary-600 to-primary-500 hover:scale-[1.02] disabled:from-slate-300 disabled:to-slate-300 disabled:cursor-not-allowed disabled:hover:scale-100 text-white font-semibold py-3 rounded-full flex items-center justify-center gap-2 shadow-glow transition-all duration-300 ease-smooth"
        >
          <FaMicrophone />
          {t("forms.startListening")}
        </button>
      ) : (
        <button
          type="button"
          onClick={onStop}
          className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white font-semibold py-3 rounded-full flex items-center justify-center gap-2 shadow-glow transition-all duration-300 animate-pulse"
        >
          <FaStop />
          {t("forms.stopListening")}
        </button>
      )}

      {listening && (
        <p className="mt-2 text-xs text-red-600 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-600 inline-block animate-ping" />
          {t("forms.listening")}
        </p>
      )}

      {error && (
        <p className="mt-2 text-xs text-red-600 dark:text-red-300 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      <div className="mt-3 glass-panel rounded-2xl p-3.5">
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">{t("forms.voicePreview")}</p>
        <p className="text-slate-800 dark:text-slate-100 min-h-6">
          {transcript || t("forms.nothingRecognized")}
        </p>
      </div>

      <div className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        <p>{t("forms.examples")}:</p>
        <ul className="list-disc ml-5 mt-1 space-y-1">
          {t("forms.examplesList", { returnObjects: true }).map((example) => (
            <li key={example}>{example}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SpeechButton;
