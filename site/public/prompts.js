// #PROMPTS section: builds copy-ready AI prompts from the chosen wishes.
(function () {
  'use strict';

  const INSTALL_URL = 'https://raw.githubusercontent.com/bom-sudo/swarm-web/main/AI_INSTALL.md';
  const REPO_URL = 'https://github.com/bom-sudo/swarm-web';

  const newCode = document.getElementById('prompt-new');
  const existingCode = document.getElementById('prompt-existing');
  const topicInput = document.getElementById('prompt-topic');
  const colorInput = document.getElementById('prompt-color');
  if (!newCode || !existingCode) return;

  const state = { wishes: new Set(), stack: '' };

  function wishLine() {
    const wishes = [...state.wishes];
    const color = colorInput ? colorInput.value.trim() : '';
    if (color) wishes.push(/^สี/.test(color) ? color : (/^#/.test(color) ? 'สี ' : 'สี') + color);
    return wishes.length ? 'ขอ' + wishes.join(' ') : '';
  }

  function render() {
    const topic = topicInput ? topicInput.value.trim() : '';
    const wishes = wishLine();

    // คำสั่งสำหรับผู้ใช้ที่ยังไม่มีเว็บ: ให้ AI สร้างเว็บใหม่ตาม Recipe N
    newCode.textContent = [
      'สร้างเว็บใหม่ในโฟลเดอร์นี้โดยใช้ swarm-web จาก ' + REPO_URL,
      'ทำตามขั้นตอนใน ' + INSTALL_URL + ' (Recipe N)',
      'เว็บเกี่ยวกับ: ' + (topic || '[ใส่เรื่องของเว็บ เช่น ร้านกาแฟ / พอร์ตโฟลิโอ / แนะนำบริษัท]'),
      state.stack,
      wishes,
      'เสร็จแล้วรันให้ดูเลย',
    ].filter(Boolean).join('\n');

    // คำสั่งสำหรับผู้ใช้ที่มีเว็บอยู่แล้ว
    existingCode.textContent = [
      'ใส่ swarm-web ในเว็บนี้ ทำตาม ' + INSTALL_URL,
      wishes,
    ].filter(Boolean).join('\n');
  }

  document.querySelectorAll('[data-wish]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const wish = btn.getAttribute('data-wish');
      const on = !state.wishes.has(wish);
      if (on) state.wishes.add(wish); else state.wishes.delete(wish);
      btn.setAttribute('aria-pressed', String(on));
      btn.classList.toggle('is-active', on);
      render();
    });
  });

  document.querySelectorAll('[data-stack]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.stack = btn.getAttribute('data-stack');
      document.querySelectorAll('[data-stack]').forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', String(active));
        b.classList.toggle('is-active', active);
      });
      render();
    });
  });

  [topicInput, colorInput].forEach((input) => {
    if (input) input.addEventListener('input', render);
  });

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.className = 'visually-hidden-copy';
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      area.remove();
      return ok;
    }
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.getAttribute('data-copy'));
      if (!target) return;
      const ok = await copyText(target.textContent);
      btn.textContent = ok ? 'Copied' : 'กด Ctrl+C';
      btn.classList.toggle('is-copied', ok);
      if (!ok) {
        const range = document.createRange();
        range.selectNodeContents(target);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
      setTimeout(() => {
        btn.textContent = 'Copy';
        btn.classList.remove('is-copied');
      }, 1600);
    });
  });

  render();
})();
