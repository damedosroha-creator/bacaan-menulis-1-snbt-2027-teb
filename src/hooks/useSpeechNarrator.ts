import { useCallback, useEffect, useRef, useState } from 'react';
import { detectLanguage, pickPreferredVoice } from '../utils/tts';

export type NarratorStatus = 'idle' | 'playing' | 'paused';
export type NarratorTarget = 'stimulus' | 'question' | 'explanation' | null;

export function useSpeechNarrator(rate: number) {
  const [supported] = useState(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );
  const [status, setStatus] = useState<NarratorStatus>('idle');
  const [activeTarget, setActiveTarget] = useState<NarratorTarget>(null);
  const [detectedLang, setDetectedLang] = useState<'id-ID' | 'en-US'>('id-ID');
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const rateRef = useRef(rate);

  useEffect(() => {
    rateRef.current = rate;
  }, [rate]);

  useEffect(() => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    const loadVoices = () => {
      try {
        setVoices(synth.getVoices());
      } catch {
        // Ignore restricted speechSynthesis voice reads
      }
    };
    loadVoices();
    synth.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      synth.removeEventListener?.('voiceschanged', loadVoices);
      try {
        synth.cancel();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, [supported]);

  const stop = useCallback(() => {
    if (!supported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speechSynthesis cancel errors
    }
    setStatus('idle');
    setActiveTarget(null);
  }, [supported]);

  const speak = useCallback(
    (text: string, target: NarratorTarget) => {
      if (!supported || !text.trim()) return;
      try {
        const synth = window.speechSynthesis;
        synth.cancel();

        const lang = detectLanguage(text);
        setDetectedLang(lang);
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.rate = rateRef.current;
        utterance.pitch = 1;

        const available = voices.length > 0 ? voices : synth.getVoices();
        const chosenVoice = pickPreferredVoice(available, lang);
        if (chosenVoice) {
          utterance.voice = chosenVoice;
        }

        utterance.onstart = () => {
          setStatus('playing');
          setActiveTarget(target);
        };
        utterance.onpause = () => setStatus('paused');
        utterance.onresume = () => setStatus('playing');
        utterance.onend = () => {
          setStatus('idle');
          setActiveTarget(null);
        };
        utterance.onerror = () => {
          setStatus('idle');
          setActiveTarget(null);
        };

        setStatus('playing');
        setActiveTarget(target);
        synth.speak(utterance);
      } catch {
        setStatus('idle');
        setActiveTarget(null);
      }
    },
    [supported, voices]
  );

  const pause = useCallback(() => {
    if (!supported) return;
    try {
      const synth = window.speechSynthesis;
      if (synth.speaking && !synth.paused) {
        synth.pause();
        setStatus('paused');
      }
    } catch {
      // Ignore pause errors
    }
  }, [supported]);

  const resume = useCallback(() => {
    if (!supported) return;
    try {
      const synth = window.speechSynthesis;
      if (synth.paused) {
        synth.resume();
        setStatus('playing');
      }
    } catch {
      // Ignore resume errors
    }
  }, [supported]);

  return {
    supported,
    status,
    activeTarget,
    detectedLang,
    speak,
    pause,
    resume,
    stop,
  };
}
