"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_INIT_CASH,
  DEFAULT_THEME,
  THEMES,
  type ThemeId,
} from "@/lib/themes";

type MissionDone = { quiz: boolean; attend: boolean };
type CashPopup = { amount: number } | null;

type AppContextValue = {
  cash: number;
  setCash: React.Dispatch<React.SetStateAction<number>>;
  themeId: ThemeId;
  setThemeId: (id: ThemeId) => void;
  dark: boolean;
  setDark: (v: boolean) => void;
  brandColor: string;
  brandGrad: string;
  missionDone: MissionDone;
  adCount: number;
  popup: CashPopup;
  closePopup: () => void;
  handleQuizComplete: () => void;
  handleAttend: () => void;
  handleAdComplete: () => void;
  deductCash: (amount: number) => void;
  showReward: (amount: number, delay?: number) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>(DEFAULT_THEME);
  const [dark, setDark] = useState(false);
  const [cash, setCash] = useState(DEFAULT_INIT_CASH);
  const [popup, setPopup] = useState<CashPopup>(null);
  const [missionDone, setMissionDone] = useState<MissionDone>({
    quiz: false,
    attend: false,
  });
  const [adCount, setAdCount] = useState(2);

  const { color: brandColor, grad: brandGrad } =
    THEMES[themeId] ?? THEMES.orange;

  useEffect(() => {
    document.documentElement.setAttribute("data-mode", dark ? "dark" : "light");
    document.body.style.background = dark ? "#0a0a0a" : "#e0e0e5";
  }, [dark]);

  const showReward = useCallback((amount: number, delay = 0) => {
    if (delay > 0) {
      setTimeout(() => setPopup({ amount }), delay);
    } else {
      setPopup({ amount });
    }
  }, []);

  const handleQuizComplete = useCallback(() => {
    setMissionDone((d) => ({ ...d, quiz: true }));
    setCash((c) => c + 50);
    showReward(50, 380);
  }, [showReward]);

  const handleAttend = useCallback(() => {
    setMissionDone((d) => ({ ...d, attend: true }));
    setCash((c) => c + 30);
    showReward(30);
  }, [showReward]);

  const handleAdComplete = useCallback(() => {
    setAdCount((c) => c + 1);
    setCash((c) => c + 20);
    showReward(20);
  }, [showReward]);

  const deductCash = useCallback((amount: number) => {
    setCash((c) => c - amount);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      cash,
      setCash,
      themeId,
      setThemeId,
      dark,
      setDark,
      brandColor,
      brandGrad,
      missionDone,
      adCount,
      popup,
      closePopup: () => setPopup(null),
      handleQuizComplete,
      handleAttend,
      handleAdComplete,
      deductCash,
      showReward,
    }),
    [
      cash,
      themeId,
      dark,
      brandColor,
      brandGrad,
      missionDone,
      adCount,
      popup,
      handleQuizComplete,
      handleAttend,
      handleAdComplete,
      deductCash,
      showReward,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
