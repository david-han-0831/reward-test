export function textColors(dark: boolean) {
  return {
    primary: dark ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)",
    secondary: dark ? "rgba(235,235,245,0.55)" : "rgba(60,60,67,0.55)",
    cardBg: dark ? "#2c2c2e" : "#fff",
    cardBgAlt: dark ? "#1c1c1e" : "#fff",
    headerBg: dark ? "#1c1c1e" : "#fff",
    pageBg: dark ? "#000" : "#f2f2f7",
    divider: dark ? "rgba(84,84,88,0.45)" : "rgba(60,60,67,0.10)",
  };
}
