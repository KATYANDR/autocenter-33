import { useEffect, useRef, useState } from "react";
import { useCallbackModal } from "../context/CallbackModalContext.tsx";
import { cn } from "../lib/cn.ts";

/** Маска телефона вида +7 (___) ___-__-__ */
function formatPhone(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("8")) digits = "7" + digits.slice(1);
  if (!digits.startsWith("7")) digits = "7" + digits;
  digits = digits.slice(0, 11);

  const p = digits.slice(1);
  let out = "+7";
  if (p.length > 0) out += ` (${p.slice(0, 3)}`;
  if (p.length >= 3) out += ")";
  if (p.length > 3) out += ` ${p.slice(3, 6)}`;
  if (p.length > 6) out += `-${p.slice(6, 8)}`;
  if (p.length > 8) out += `-${p.slice(8, 10)}`;
  return out;
}

export function CallbackModal() {
  const { isOpen, close, subject } = useCallbackModal();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const phoneRef = useRef<HTMLInputElement>(null);

  // Блокировка прокрутки фона + закрытие по Esc + сброс формы при открытии
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    setSent(false);
    setError(false);
    const t = setTimeout(() => phoneRef.current?.focus(), 60);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      clearTimeout(t);
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  const phoneDigits = phone.replace(/\D/g, "");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneDigits.length < 11) {
      setError(true);
      phoneRef.current?.focus();
      return;
    }
    // Здесь была бы отправка на бэкенд — имитируем успех
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Заказать звонок"
    >
      {/* Затемнение */}
      <button
        type="button"
        aria-label="Закрыть"
        onClick={close}
        className="absolute inset-0 bg-night/80 backdrop-blur-sm"
      />

      {/* Карточка */}
      <div className="relative w-full max-w-lg border border-gold/30 bg-coal p-8 shadow-2xl sm:p-10">
        <div className="flex items-start justify-between gap-6">
          <h2 className="font-display text-3xl font-semibold text-sand">
            {sent ? "Заявка отправлена" : "Заказать звонок"}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Закрыть"
            className="-mr-1 -mt-1 grid size-9 shrink-0 place-items-center text-ash transition-colors hover:text-gold"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {sent ? (
          <div className="mt-6">
            <p className="text-[15px] leading-relaxed text-mist">
              Спасибо! Менеджер перезвонит вам в течение 15 минут
              {subject ? ` и расскажет об автомобиле «${subject}».` : "."}
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-8 w-full bg-gold py-4 text-[15px] font-semibold text-night transition-colors hover:bg-gold-light"
            >
              Хорошо
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6">
            <p className="text-[15px] leading-relaxed text-mist">
              {subject
                ? `Оставьте номер — подберём детали по автомобилю «${subject}» и свяжемся с вами в течение 15 минут.`
                : "Оставьте номер — менеджер свяжется с вами в течение 15 минут и подберёт автомобиль из наличия."}
            </p>

            <div className="mt-6 space-y-4">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Как к вам обращаться"
                className="w-full border border-ash/40 bg-coal px-5 py-4 text-[15px] text-paper placeholder:text-ash-2 outline-none transition-colors focus:border-gold"
              />
              <div>
                <input
                  ref={phoneRef}
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(formatPhone(e.target.value));
                    setError(false);
                  }}
                  placeholder="+7 (___) ___-__-__"
                  className={cn(
                    "w-full border bg-coal px-5 py-4 text-[15px] text-paper placeholder:text-ash-2 outline-none transition-colors focus:border-gold",
                    error ? "border-maroon" : "border-ash/40",
                  )}
                />
                {error && (
                  <p className="mt-2 text-xs text-maroon">Введите корректный номер телефона</p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full bg-gold py-4 text-[15px] font-semibold text-night transition-colors hover:bg-gold-light"
            >
              Отправить
            </button>
            <p className="mt-4 text-center text-xs text-ash-2">
              Нажимая «Отправить», вы соглашаетесь с политикой конфиденциальности
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
