"use client"

import { useTheme } from "next-themes";
import { useThemeToggle } from "@/components/ui/skiper-ui/skiper26";
import { MonitorIcon, SunIcon, MoonIcon } from "@phosphor-icons/react";
import { useState, useEffect } from "react"

const themes = {
  system: { label: "System", icon: MonitorIcon },
  light: { label: "Light", icon: SunIcon },
  dark: { label: "Dark", icon: MoonIcon },
};

export const useThemeCycle = ({ start = "bottom-left" } = {}) => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const { setCrazyDarkTheme, setCrazySystemTheme, setCrazyLightTheme } =
    useThemeToggle({ variant: "circle", start });

  const handleToggleTheme = () => {
    if (theme === "system") return setCrazyLightTheme();
    if (theme === "light") return setCrazyDarkTheme();
    if (theme === "dark") return setCrazySystemTheme();
  };

  useEffect(() => setMounted(true), []);

  const current = themes[mounted ? theme : "system"] ?? themes.system;

  return { theme, handleToggleTheme, current };
};
