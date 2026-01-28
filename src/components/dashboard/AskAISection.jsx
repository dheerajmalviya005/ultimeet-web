"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import { HiSparkles } from "react-icons/hi2";
import { API } from "@/lib/api";
import { useParams } from "next/navigation";
import { useI18n } from "@/i18n/useI18n";

const Suggestion = ({ text, onClick }) => (
  <button
    onClick={onClick}
    className={[
      "w-full sm:w-auto text-left",
      "box-border",
      "flex items-center justify-center",
      "px-[8.88281px] py-[8.88281px]",
      "gap-[8.88px]",
      "rounded-[7.10625px]",
      "bg-white/50 border border-white",
      "text-[12.4359px] leading-[16px] font-normal",
      "text-[#160211]",
      "hover:bg-white/70 transition",
    ].join(" ")}
  >
    {text}
  </button>
);

function cx(...a) {
  return a.filter(Boolean).join(" ");
}

export default function AskAISection() {
  const [value, setValue] = useState("");
  const [typedByUser, setTypedByUser] = useState(false);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatRef = useRef(null);
  const endRef = useRef(null);

  const params = useParams();
  const lang = typeof params?.lang === "string" ? params.lang : "en";

  const { t } = useI18n(lang);

  const suggestions = [
    t("dashboard.askAi.suggestion1"),
    t("dashboard.askAi.suggestion2"),
    t("dashboard.askAi.suggestion3"),
  ];

  const hideSuggestions = typedByUser && value.trim().length > 0;

  useEffect(() => {
    const el = chatRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    });
  }, [messages, loading]);

  const handleSend = async () => {
    const text = value.trim();
    if (!text || loading) return;

    const userMsg = { id: crypto.randomUUID(), role: "user", text };

    setMessages((prev) => [...prev, userMsg]);
    setValue("");
    setTypedByUser(false);
    setLoading(true);

    try {
      const res = await API.chat({ query: text });

      const aiText =
        res?.success && res?.answer?.answer
          ? res.answer.answer
          : t("dashboard.askAi.fallbackAnswer");

      const aiMsg = { id: crypto.randomUUID(), role: "ai", text: aiText };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      const aiMsg = {
        id: crypto.randomUUID(),
        role: "ai",
        text: error?.message || t("dashboard.askAi.error"),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mt-0" style={{ overflowAnchor: "none" }}>
      <div
        className={cx(
          "relative overflow-hidden border border-black/5 bg-white",
          "rounded-[28.425px]",
          "mx-auto w-full",
          "lg:h-[353px]",
          "py-0",
          "px-4 sm:px-6 lg:px-[89px]"
        )}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,231,239,0.95)_0%,rgba(237,240,255,0.80)_45%,rgba(247,247,255,0)_75%)]" />

        <div className="relative h-full flex flex-col">
          {/* Header */}
          <div
            className={cx(
              "w-full",
              "flex flex-col items-center",
              "gap-[10px]",
              "pt-[34px]"
            )}
          >
            <HiSparkles size={33} />
            <div className="font-normal text-[21.3187px] leading-[29px] text-center text-[#160211]">
              {t("dashboard.AskNovaAnything")}
            </div>
          </div>

          {/* Chat area */}
          <div className="mt-[18px] flex-1 min-h-0">
            <div
              ref={chatRef}
              className={[
                "w-full",
                "max-h-[150px] lg:max-h-[170px]",
                "overflow-y-auto",
                "overflow-x-hidden",
                "no-scrollbar",
                "pr-1",
                "pb-5",
                "space-y-3",
              ].join(" ")}
            >
              {messages.length === 0 ? (
                <div
                  className={cx(
                    "w-full flex flex-col items-center gap-[34px]",
                    "mt-[16px]"
                  )}
                >
                  <div
                    className={cx(
                      "w-full flex flex-col items-start gap-[14px]",
                      "transition-opacity duration-200",
                      hideSuggestions
                        ? "opacity-0 pointer-events-none"
                        : "opacity-100"
                    )}
                  >
                    <div className="text-[12.4359px] leading-[17px] font-bold text-[#56637E]">
                      {t("dashboard.SuggestionsonwhattoaskNova")}
                    </div>

                    <div className="flex flex-col gap-[12px] sm:flex-row sm:flex-wrap sm:gap-[12px]">
                      {suggestions.map((s) => (
                        <Suggestion
                          key={s}
                          text={s}
                          onClick={() => {
                            setValue(s);
                            setTypedByUser(false);
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={cx(
                        "w-full flex",
                        m.role === "user" ? "justify-start" : "justify-end"
                      )}
                    >
                      <div
                        className={[
                          "max-w-[88%] sm:max-w-[74%]",
                          "rounded-[12px]",
                          "px-3 py-2",
                          "text-[12.8px] leading-[18px]",
                          "whitespace-pre-wrap",
                          "break-all",
                          "[overflow-wrap:anywhere]",
                          "min-w-0",
                          m.role === "user"
                            ? "bg-white/80 border border-black/10 text-[#160211]"
                            : "bg-[#E9EDF5] text-[#0E1420] border border-black/5",
                        ].join(" ")}
                      >
                        {m.text}
                      </div>
                    </div>
                  ))}

                  {loading && (
                    <div className="w-full flex justify-end">
                      <div
                        className={[
                          "max-w-[88%] sm:max-w-[74%]",
                          "w-full",
                          "h-[36px]",
                          "rounded-[10px]",
                          "px-3",
                          "flex items-center gap-2",
                          "border border-black/5",
                          "text-[#0E1420]",
                          "bg-[linear-gradient(90deg,#EEF2FA_0%,#E6ECF7_35%,#EEF2FA_70%)]",
                          "bg-[length:200%_100%]",
                        ].join(" ")}
                        style={{ animation: "shimmer 1.2s linear infinite" }}
                      >
                        <HiSparkles className="shrink-0" size={16} />
                        <span className="text-[12.5px] leading-[18px] opacity-80">
                          {t("dashboard.askAi.thinking")}
                        </span>
                      </div>
                    </div>
                  )}

                  <div ref={endRef} />
                </>
              )}
            </div>
          </div>

          {/* Input */}
          <div className="mt-[14px] pb-[22px]">
            <div
              className={cx(
                "relative",
                "h-[49.74px]",
                "rounded-[7.10625px]",
                "bg-white",
                "border border-[0.888281px] border-[rgba(22,2,17,0.3)]",
                "flex items-center"
              )}
            >
              <input
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  setTypedByUser(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={t("dashboard.askAi.placeholder")}
                className={cx(
                  "w-full h-full",
                  "rounded-[7.10625px]",
                  "bg-transparent",
                  "pl-[12px] pr-[52px]",
                  "text-[12.4359px] leading-[17px] font-normal",
                  "text-[#56637E]",
                  "placeholder:text-[#56637E]",
                  "outline-none",
                  "focus:ring-2 focus:ring-black/10"
                )}
              />

              <button
                type="button"
                onClick={handleSend}
                className={cx(
                  "absolute right-[10px] top-1/2 -translate-y-1/2",
                  "w-[31.98px] h-[31.98px]",
                  "grid place-items-center",
                  "rounded-[7.10625px]",
                  "hover:bg-black/5 transition",
                  loading ? "opacity-60 cursor-not-allowed" : ""
                )}
                aria-label={t("dashboard.askAi.send")}
              >
                <Send size={18} className="text-[rgba(69,98,136,0.7)]" />
              </button>
            </div>

            <div className="h-4 md:hidden" />
          </div>
        </div>
      </div>
    </section>
  );
}
