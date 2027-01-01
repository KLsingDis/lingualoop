'use strict';

const Voice = {
  create(env, library, warn) {
    let current;
    function stop() {
      const previous = current;
      current = null;
      previous?.pause?.();
      env.speechSynthesis?.cancel();
    }

    function play(locale, text, done) {
      stop();
      function finish(source) {
        if (source !== current) return;
        current = null;
        done?.();
      }
      function fallback() {
        if (!env.speechSynthesis) return warn('暂无本地音频，请安装系统语音包或改用看中文打。');
        const utter = current = new env.SpeechSynthesisUtterance(text);
        utter.lang = locale;
        utter.rate = 0.85;
        utter.onend = () => finish(utter);
        utter.onerror = () => {
          if (current !== utter) return;
          current = null;
          warn('发音不可用，请检查系统语音包后再试。');
        };
        env.speechSynthesis.speak(utter);
      }
      const clips = library[locale];
      if (!clips || !Object.hasOwn(clips, text) || !env.Audio) return fallback();
      const clip = current = new env.Audio(clips[text]);
      clip.onended = () => finish(clip);
      clip.onerror = () => {
        if (current !== clip) return;
        current = null;
        clip.pause();
        fallback();
      };
      clip.play()?.catch(clip.onerror);
    }
    return { play, stop };
  }
};
if (typeof module !== 'undefined') module.exports = Voice;
