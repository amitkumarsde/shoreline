"use client";

import { templateData } from "@content/template-data";
import { Volume2, VolumeOff } from "lucide-react";
import { useEffect, useState } from "react";
import {
  onSoundChange,
  playSound,
  readSoundChoice,
  setSound,
} from "@/lib/sound";

// Small round button, bottom-left: turns music and action sounds on or off.
export function SoundButton() {
  const [on, setOn] = useState(false);
  const [remembered, setRemembered] = useState(false);
  const t = templateData.opening;

  useEffect(() => {
    setRemembered(readSoundChoice());
    return onSoundChange(setOn);
  }, []);

  const toggle = () => {
    setSound(!on);
    if (!on) playSound("chime");
  };

  return (
    <button
      type="button"
      className={`fx-sound${remembered && !on ? " is-hint" : ""}`}
      aria-pressed={on}
      aria-label={on ? t.musicOff : t.musicOn}
      onClick={toggle}
    >
      {on ? <Volume2 aria-hidden="true" /> : <VolumeOff aria-hidden="true" />}
    </button>
  );
}
