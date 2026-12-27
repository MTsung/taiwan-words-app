// 公開聯絡信箱（所有頁面都從這裡讀）。
const CONTACT_EMAIL = 'MTsung103035@gmail.com';

(function () {
  const root = document.documentElement;

  function pick() {
    try {
      const saved = localStorage.getItem('lang');
      if (saved === 'en' || saved === 'zh-Hant') return saved;
    } catch (_) {}
    return 'zh-Hant';
  }

  function apply(lang) {
    root.lang = lang;
    document.querySelectorAll('.lang button').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.set === lang));
    });
    const t = document.querySelector(`meta[name="title-${lang}"]`);
    if (t) document.title = t.content;
  }

  apply(pick());

  document.addEventListener('DOMContentLoaded', () => {
    apply(root.lang);
    document.querySelectorAll('.lang button').forEach((b) => {
      b.addEventListener('click', () => {
        apply(b.dataset.set);
        try {
          localStorage.setItem('lang', b.dataset.set);
        } catch (_) {}
      });
    });
    document.querySelectorAll('.email').forEach((a) => {
      a.textContent = CONTACT_EMAIL;
      a.href = 'mailto:' + CONTACT_EMAIL;
    });
  });
})();
