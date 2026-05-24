export type ThemeId = "orange" | "blue" | "purple" | "green";

export const THEMES: Record<
  ThemeId,
  { color: string; grad: string }
> = {
  orange: {
    color: "#FF6B00",
    grad: "linear-gradient(135deg,#FF6B00,#FF9500)",
  },
  blue: {
    color: "#007AFF",
    grad: "linear-gradient(135deg,#007AFF,#5AC8FA)",
  },
  purple: {
    color: "#AF52DE",
    grad: "linear-gradient(135deg,#AF52DE,#FF2D55)",
  },
  green: {
    color: "#34C759",
    grad: "linear-gradient(135deg,#34C759,#30D158)",
  },
};

export const DEFAULT_THEME: ThemeId = "blue";
export const DEFAULT_INIT_CASH = 8000;
