'use client';
// Browser text-to-speech (Web Speech API). Speech happens on the device; with some voices the
// browser vendor may process the text online (disclosed in the Privacy Policy).
import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const isSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

export function useSpeech() {
  const supported = useSyncExternalStore(subscribe, isSupported, () => false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => () => {
    if (isSupported()) window.speechSynthesis.cancel();
  }, []);

  const speak = useCallback(
    (text: string, lang: string, rate = 0.95) => {
      if (!isSupported()) return;
      const synth = window.speechSynthesis;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = rate;
      const voice = synth.getVoices().find((v) => v.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
      if (voice) u.voice = voice;
      u.onstart = () => setSpeaking(true);
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      synth.speak(u);
    },
    [],
  );

  const stop = useCallback(() => {
    if (isSupported()) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  return { supported, speaking, speak, stop };
}

export const voiceLang = (lang: 'en' | 'fr') => (lang === 'fr' ? 'fr-FR' : 'en-GB');
