'use strict';

const Voice = {
  demo(symbol, word, reveal) {
    if (!/^\/.+\/$/.test(symbol)) return symbol;
    return reveal && word ? [symbol, word, symbol] : [symbol, symbol];
  },
  create(env, library, warn) {
    let current;
    function stop() {
      const previous = current;
      current = null;
      previous?.pause?.();
      env.speechSynthesis?.cancel();
    }

    function play(locale, text, done, { rate = 1, repeat = 1 } = {}) {
      stop();
      const parts = Array.isArray(text) ? text : [text];
      const clips = library[locale];
      let index = 0;
      function finish(source) {
        if (source !== current) return;
        current = null;
        if (++index < parts.length * repeat) next();
        else done?.();
      }
      function fallback(part) {
        // 系统语音可能把 IPA 当作字母或标点读出，单音缺失时不猜读。
        if (locale === 'en-GB' && /^\/.+\/$/.test(part)) {
          return warn('音标单音不可用，请播放例词或检查本地发音文件。');
        }
        if (!env.speechSynthesis || !env.SpeechSynthesisUtterance) {
          return warn('暂无本地音频，请安装系统语音包或改用看中文打。');
        }
        const utter = current = new env.SpeechSynthesisUtterance(part);
        utter.lang = locale;
        utter.rate = 0.85 * rate;
        utter.onend = () => finish(utter);
        utter.onerror = () => {
          if (current !== utter) return;
          current = null;
          warn('发音不可用，请检查系统语音包后再试。');
        };
        env.speechSynthesis.speak(utter);
      }
      function next() {
        const part = parts[index % parts.length];
        if (!clips || !Object.hasOwn(clips, part) || !env.Audio) return fallback(part);
        const clip = current = new env.Audio(clips[part]);
        clip.playbackRate = rate;
        clip.onended = () => finish(clip);
        clip.onerror = () => {
          if (current !== clip) return;
          current = null;
          clip.pause();
          fallback(part);
        };
        clip.play()?.catch(clip.onerror);
      }
      next();
    }
    return { play, stop };
  }
};
if (typeof module !== 'undefined') module.exports = Voice;
