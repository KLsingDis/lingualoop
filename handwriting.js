'use strict';

const Handwriting = (() => {
  const section = document.querySelector('#handwriting');
  const canvas = document.querySelector('#writingCanvas');
  const guide = document.querySelector('#writingGuide');
  const hint = document.querySelector('#writingHint');
  const context = canvas.getContext('2d');
  let pointer = null;

  function clear() {
    pointer = null;
    context.clearRect(0, 0, canvas.width, canvas.height);
  }

  function point(event) {
    const bounds = canvas.getBoundingClientRect();
    return [
      (event.clientX - bounds.left) * canvas.width / bounds.width,
      (event.clientY - bounds.top) * canvas.height / bounds.height
    ];
  }

  canvas.onpointerdown = event => {
    if (pointer !== null || event.button !== 0) return;
    pointer = event.pointerId;
    canvas.setPointerCapture(pointer);
    const [x, y] = point(event);
    context.fillStyle = context.strokeStyle = '#183833';
    context.lineWidth = 12;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.beginPath();
    context.arc(x, y, 6, 0, Math.PI * 2);
    context.fill();
    context.beginPath();
    context.moveTo(x, y);
  };

  canvas.onpointermove = event => {
    if (event.pointerId !== pointer) return;
    const [x, y] = point(event);
    context.lineTo(x, y);
    context.stroke();
    context.beginPath();
    context.moveTo(x, y);
  };
  canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = event => {
    if (event.pointerId === pointer) pointer = null;
  };
  document.querySelector('#clearWriting').onclick = clear;

  function reset(visible, answer) {
    section.hidden = !visible || !context;
    if (!context) return;
    clear();
    guide.textContent = visible ? answer : '';
    guide.style.fontSize = answer && [...answer].length > 1
      ? Math.floor(190 / [...answer].length) + 'px' : '';
    hint.textContent = answer ? '在淡色字样上描写，再输入检查。' : '在空格里默写，再输入检查。';
  }

  return { reset };
})();
