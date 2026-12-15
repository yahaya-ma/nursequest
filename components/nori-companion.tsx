"use client";

import { useCallback, useEffect, useState } from "react";

export type NoriMood = "welcoming" | "thinking" | "encouraging" | "celebrating" | "concerned";

type NoriCompanionProps = {
  message: string;
  mood?: NoriMood;
  compact?: boolean;
  /** Kept for call-site compatibility; audio cues are intentionally not autoplayed. */
  eventKey?: string;
  showControls?: boolean;
  onHintRequest?: () => void;
};

export default function NoriCompanion({
  message,
  mood = "welcoming",
  compact = false,
  showControls = true,
  onHintRequest,
}: NoriCompanionProps) {
  const [voiceAvailable, setVoiceAvailable] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      setVoiceAvailable(false);
      return;
    }

    const updateAvailability = () => setVoiceAvailable(true);
    updateAvailability();
    window.speechSynthesis.addEventListener?.("voiceschanged", updateAvailability);

    return () => {
      window.speechSynthesis.removeEventListener?.("voiceschanged", updateAvailability);
      window.speechSynthesis.cancel();
    };
  }, []);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  const speak = useCallback(() => {
    if (!voiceAvailable || typeof window === "undefined" || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find((voice) => voice.lang.toLowerCase() === "en-ng")
      ?? voices.find((voice) => voice.lang.toLowerCase() === "en-gb")
      ?? voices.find((voice) => voice.lang.toLowerCase().startsWith("en"));
    if (preferredVoice) utterance.voice = preferredVoice;
    utterance.lang = preferredVoice?.lang ?? "en-NG";
    utterance.rate = 0.96;
    utterance.pitch = 1.04;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }, [message, voiceAvailable]);

  useEffect(() => () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  return (
    <section
      className={`nori-companion ${compact ? "nori-companion-compact" : ""} nori-mood-${mood}`}
      aria-label="Nori learning companion"
    >
      <div className="nori-companion-art" aria-hidden="true">
        <svg viewBox="0 0 220 244" focusable="false">
          <defs>
            <linearGradient id="nori-scrubs" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#4cb4a7"/><stop offset="1" stopColor="#176d70"/></linearGradient>
            <linearGradient id="nori-skin" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#a85e3d"/><stop offset="1" stopColor="#75402f"/></linearGradient>
            <linearGradient id="nori-cap-shade" x1="0" x2="1"><stop offset="0" stopColor="#fff"/><stop offset="1" stopColor="#dce9e8"/></linearGradient>
          </defs>
          <ellipse cx="111" cy="230" rx="62" ry="8" fill="#0d3444" opacity=".15"/>
          <path d="M67 74 C42 45 60 14 105 16 C151 11 174 44 151 81 L147 106 L72 105Z" fill="#252b35"/>
          <circle cx="154" cy="49" r="22" fill="#252b35"/>
          <path d="M56 201 C58 155 75 137 110 137 C148 137 164 158 167 201 L170 224 L52 224Z" fill="url(#nori-scrubs)" stroke="#164f5b" strokeWidth="3"/>
          <path d="M84 143 L110 170 L137 143" fill="#f2f8f6"/>
          <path d="M96 158 L110 174 L124 158" fill="#d9ece7"/>
          <path d="M74 173 L50 205 Q43 213 50 220 Q57 226 64 217 L91 188" fill="url(#nori-skin)" stroke="#613b31" strokeWidth="2"/>
          <path d="M146 171 L166 198 Q173 207 166 214 Q158 220 152 211 L132 188" fill="url(#nori-skin)" stroke="#613b31" strokeWidth="2"/>
          <path d="M72 63 C72 38 88 28 111 28 C136 28 151 44 151 70 L146 112 C143 134 128 147 110 147 C91 147 77 132 74 111Z" fill="url(#nori-skin)" stroke="#613b31" strokeWidth="2"/>
          <path d="M72 72 C67 41 87 22 112 22 C139 22 153 42 149 71 C137 62 131 51 129 43 C115 58 94 64 72 72Z" fill="#242934"/>
          <path d="M61 47 Q62 13 110 11 Q160 11 162 47 L157 61 Q110 48 66 63Z" fill="url(#nori-cap-shade)" stroke="#b9d0ce" strokeWidth="3"/>
          <path d="M103 26 H119 V34 H127 V44 H119 V52 H103 V44 H95 V34 H103Z" fill="#238b7e"/>
          <ellipse cx="93" cy="91" rx="4" ry="6" fill="#282b32"/>
          <ellipse cx="128" cy="91" rx="4" ry="6" fill="#282b32"/>
          <circle cx="94" cy="89" r="1.4" fill="#fff"/>
          <circle cx="129" cy="89" r="1.4" fill="#fff"/>
          <path d={mood === "concerned" ? "M101 119 Q111 109 121 119" : mood === "thinking" ? "M101 118 Q111 114 121 118" : "M99 113 Q111 128 124 113"} fill="none" stroke="#542f2d" strokeWidth="3" strokeLinecap="round"/>
          <path d="M84 105 Q91 110 97 106 M126 106 Q134 110 140 104" fill="none" stroke="#c47d68" strokeWidth="3" strokeLinecap="round" opacity=".7"/>
          <path d="M91 146 Q110 164 130 146" fill="none" stroke="#e7f4f0" strokeWidth="4" strokeLinecap="round"/>
          <path d="M92 151 Q82 178 100 193 M129 151 Q141 178 121 193" fill="none" stroke="#d8e7e5" strokeWidth="4" strokeLinecap="round"/>
          <circle cx="110" cy="194" r="8" fill="#e3f0ed" stroke="#9abdb8" strokeWidth="3"/>
          <rect x="131" y="168" width="22" height="17" rx="4" fill="#f6fbf9" stroke="#d1e4df"/>
          <path d="M139 171 H145 V176 H150 V182 H145 V187 H139 V182 H134 V176 H139Z" fill="#238b7e"/>
        </svg>
      </div>
      <div className="nori-companion-copy">
        <div className="nori-companion-heading">
          <strong>Nori</strong>
          <span>Your learning companion</span>
        </div>
        <p className="nori-companion-message" aria-live="polite">{message}</p>
        {showControls && (
          <div className="nori-companion-controls" aria-label="Nori audio controls">
            {onHintRequest && <button type="button" className="nori-hint-button" onClick={onHintRequest}>Need a hint?</button>}
            {speaking ? (
              <button type="button" className="nori-voice-button" onClick={stopSpeaking}>Stop Nori</button>
            ) : (
              <button
                type="button"
                className="nori-voice-button"
                onClick={speak}
                disabled={!voiceAvailable}
                aria-label="Listen to Nori"
                title={voiceAvailable ? "Hear Nori read this message aloud" : "Speech playback is not supported by this browser"}
              >
                {voiceAvailable ? "▶ Listen to Nori" : "Voice unavailable"}
              </button>
            )}
          </div>
        )}
        <p className="nori-audio-note">Voice playback uses your device&apos;s available speech voice.</p>
      </div>
    </section>
  );
}
