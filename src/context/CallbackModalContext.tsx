import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

interface CallbackModalValue {
  isOpen: boolean;
  /** Открыть модалку. Можно передать контекст (напр. название авто). */
  open: (subject?: string) => void;
  close: () => void;
  subject?: string;
}

const Ctx = createContext<CallbackModalValue | null>(null);

export function CallbackModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [subject, setSubject] = useState<string | undefined>();

  const open = useCallback((s?: string) => {
    setSubject(s);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ isOpen, open, close, subject }), [isOpen, open, close, subject]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCallbackModal() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCallbackModal must be used within CallbackModalProvider");
  return ctx;
}
