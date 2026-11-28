// public/ deployment bridge. Existing chat, API, quiz, data and storage files are untouched.
(() => {
  'use strict';
  const url = 'https://gemini.google.com/gem/1Lxbl8X-zLtoAGXkfvZXZ7ZyQfBv_Kxz_?usp=sharing';
  const label = 'DermaNote AI 상담 시작';
  const selector = 'button[data-page="ask"], button[data-topic], button[data-tab="ai"], button[onclick], a[onclick]';
  const isEntry = el => el instanceof Element && (
    el.matches('[data-page="ask"], [data-topic], [data-tab="ai"]') ||
    /\baskAIAssistant\s*\(|\bswitchTab\s*\(\s*['"]ai['"]/.test(el.getAttribute('onclick') || '')
  );
  function openGem() { window.open(url, '_blank', 'noopener,noreferrer'); }
  function decorate() {
    for (const el of document.querySelectorAll(selector)) {
      if (!isEntry(el)) continue;
      const a = document.createElement('a');
      for (const attr of el.attributes) {
        if (!['onclick','type','role','href','target','rel'].includes(attr.name)) a.setAttribute(attr.name,attr.value);
      }
      a.classList.remove('nav-tab-btn');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.dataset.dermanoteGem = 'public-v1';
      a.setAttribute('aria-describedby','dermanote-external-ai-note');
      a.title = '외부 Gemini 서비스에서 새 탭으로 열립니다';
      // Keep the existing concern-topic text; all explicit AI consultation labels are unified.
      if (el.hasAttribute('data-topic')) a.innerHTML = el.innerHTML;
      else a.textContent = el.closest('#site-nav') ? 'AI 상담' : label;
      el.replaceWith(a);
    }
  }
  // Existing render() is synchronous: decorate before the next user interaction.
  if (typeof window.render === 'function') {
    const previousRender = window.render;
    window.render = function (...args) {
      const result = previousRender.apply(this,args);
      decorate();
      return result;
    };
  }
  if (typeof window.switchTab === 'function') {
    const previousSwitchTab = window.switchTab;
    window.switchTab = function (tabName,...args) {
      return tabName === 'ai' ? openGem() : previousSwitchTab.call(this,tabName,...args);
    };
  }
  if (typeof window.askAIAssistant === 'function') window.askAIAssistant = openGem;
  document.addEventListener('click',event => {
    if (!(event.target instanceof Element)) return;
    const entry = event.target.closest('a[data-dermanote-gem], '+selector);
    if (!entry) return;
    if (entry.matches('a[data-dermanote-gem]')) {
      // Keep native anchor behavior; stop the legacy delegated button routes.
      event.stopImmediatePropagation();
    } else if (isEntry(entry)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      openGem();
    }
  },true);
  decorate();
  new MutationObserver(decorate).observe(document.body,{childList:true,subtree:true});
})();
