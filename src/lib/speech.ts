import type { Language } from '../types';
import { SPEECH_LOCALES } from './i18n';

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

export function findVoiceForLanguage(language: Language): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const preferred = SPEECH_LOCALES[language];
  for (const tag of preferred) {
    const exact = voices.find((v) => v.lang.toLowerCase() === tag.toLowerCase());
    if (exact) return exact;
  }
  for (const tag of preferred) {
    const prefix = tag.split('-')[0].toLowerCase();
    const partial = voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
    if (partial) return partial;
  }
  return null;
}

export function stopSpeech(): void {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(
  text: string,
  language: Language,
  onEnd?: () => void,
  onError?: () => void
): { started: boolean; unsupported: boolean } {
  if (!isSpeechSupported()) {
    return { started: false, unsupported: true };
  }

  const voice = findVoiceForLanguage(language);
  // If non-English requested and browser has voices loaded with zero matching voice, gracefully report unsupported
  const allVoices = window.speechSynthesis.getVoices();
  if (language !== 'en' && allVoices.length > 0 && !voice) {
    return { started: false, unsupported: true };
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = voice ? voice.lang : SPEECH_LOCALES[language][0];
  if (voice) utterance.voice = voice;
  utterance.rate = language === 'en' ? 0.96 : 0.92;
  utterance.pitch = 1;

  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onError?.();

  window.speechSynthesis.speak(utterance);
  return { started: true, unsupported: false };
}
