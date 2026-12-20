"use client";

import { createContext, useEffect, useRef, useState } from "react";
import { load, press, release, setPath } from "button-sounds";

setPath("/sounds/btn");

const SOUNDS = {
  hover: { name: "sd-standard", volume: 0.7 },
  press: { name: "sd-clicky", volume: 0.75 },
  menuOpen: { name: "synth-on", volume: 0.7 },
  menuClose: { name: "synth-off", volume: 0.7 },
  toggleOn: { name: "lock-open", volume: 0.75 },
};

const HOVER_GAP_MS = 60;

export const SoundContext = createContext();

export const SoundProvider = ({ children }) => {
  const [sound, setSound] = useState(false);
  const lastHoverAt = useRef(0);

  useEffect(() => {
    if (!sound) return;
    Object.values(SOUNDS).forEach(({ name }) => load(name));
  }, [sound]);

  const play = (kind) => {
    const { name, volume } = SOUNDS[kind];
    press(name, { volume });
  };

  const playHover = () => {
    if (!sound) return;
    const now = performance.now();
    if (now - lastHoverAt.current < HOVER_GAP_MS) return;
    lastHoverAt.current = now;
    play("hover");
  };

  const playPress = () => {
    if (!sound) return;
    play("press");
    const { name, volume } = SOUNDS.press;
    window.addEventListener("pointerup", () => release(name, { volume }), {
      once: true,
    });
  };

  const playMenuOpen = () => {
    if (sound) play("menuOpen");
  };

  const playMenuClose = () => {
    if (sound) play("menuClose");
  };

  const toggleSound = () => {
    if (sound) {
      setSound(false);
      return;
    }
    setSound(true);
    play("toggleOn");
  };

  return (
    <SoundContext.Provider
      value={{
        sound,
        toggleSound,
        playHover,
        playPress,
        playMenuOpen,
        playMenuClose,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
};
