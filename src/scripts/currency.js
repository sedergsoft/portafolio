(() => {
  const STORAGE_KEY = 'sederg-usd-rub';
  const STORAGE_TS = 'sederg-usd-rub-ts';
  const TTL_MS = 60 * 60 * 1000; // 1 hora

  let rate = null;
  let pending = null;

  function getLang() {
    return window.__sedergLang || document.documentElement.lang || 'es';
  }

  function readCached() {
    try {
      const v = Number(localStorage.getItem(STORAGE_KEY));
      const ts = Number(localStorage.getItem(STORAGE_TS));
      if (v > 0 && ts > 0 && Date.now() - ts < TTL_MS) return v;
    } catch (e) {}
    return null;
  }

  async function fetchRate() {
    const cached = readCached();
    if (cached) {
      rate = cached;
      return rate;
    }
    if (pending) return pending;
    pending = (async () => {
      const endpoints = [
        'https://open.er-api.com/v6/latest/USD',
        'https://api.frankfurter.app/latest?from=USD&to=RUB',
      ];
      for (const url of endpoints) {
        try {
          const res = await fetch(url, { cache: 'no-store' });
          if (!res.ok) continue;
          const data = await res.json();
          const v = Number(data?.rates?.RUB);
          if (v > 0) {
            rate = v;
            try {
              localStorage.setItem(STORAGE_KEY, String(v));
              localStorage.setItem(STORAGE_TS, String(Date.now()));
            } catch (e) {}
            try { window.dispatchEvent(new CustomEvent('sederg:currency', { detail: { rate: v } })); } catch (e) {}
            return rate;
          }
        } catch (e) {}
      }
      // Último recurso: último valor guardado aunque esté viejo.
      try {
        const old = Number(localStorage.getItem(STORAGE_KEY));
        if (old > 0) {
          rate = old;
          return rate;
        }
      } catch (e) {}
      return null;
    })().finally(() => {
      pending = null;
    });
    return pending;
  }

  function formatRub(usd) {
    if (!rate) return null;
    const rub = usd * rate;
    // Redondeo amigable: a centenas para montos grandes, entero para chicos.
    const rounded = rub >= 10000 ? Math.round(rub / 100) * 100 : Math.round(rub);
    return new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(rounded) + ' ₽';
  }

  function formatUsd(usd) {
    const n = Number(usd);
    const s = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n);
    return '$' + s;
  }

  function originalText(el) {
    if (!el.dataset.priceOriginal) el.dataset.priceOriginal = el.textContent || '';
    return el.dataset.priceOriginal;
  }

  function applyToElement(el, lang) {
    const usd = Number(el.dataset.priceUsd);
    if (!usd) return;
    originalText(el);

    if (lang !== 'ru') {
      el.textContent = formatUsd(usd);
      el.removeAttribute('title');
      return;
    }

    const rub = formatRub(usd);
    if (rub) {
      el.textContent = rub;
      el.title = formatUsd(usd) + ' USD';
    } else {
      el.textContent = formatUsd(usd);
    }
  }

  function applyAll(lang) {
    const l = lang || getLang();
    document.querySelectorAll('[data-price-usd]').forEach((el) => applyToElement(el, l));
    document.querySelectorAll('[data-price-currency-label]').forEach((el) => {
      el.textContent = l === 'ru' ? '' : (el.dataset.original || el.textContent);
      if (!el.dataset.original) el.dataset.original = el.textContent;
      el.style.display = l === 'ru' ? 'none' : '';
    });
    document.querySelectorAll('[data-price-currency]').forEach((el) => {
      if (!el.dataset.original) el.dataset.original = el.textContent;
      el.textContent = l === 'ru' ? 'RUB' : (el.dataset.original || 'USD');
    });
    // Oculta etiquetas "USD" sueltas en tarjetas cuando mostramos rublos.
    document.querySelectorAll('[data-i18n="pr.currency"], [data-i18n="price.currencyLabel"]').forEach((el) => {
      if (!el.dataset.original) el.dataset.original = el.textContent;
      el.style.display = l === 'ru' ? 'none' : '';
    });
    applyToTextNodes(l);
  }

  function shouldSkip(node) {
    const p = node.parentElement;
    if (!p) return true;
    if (p.closest('script,style,noscript,astro-island')) return true;
    if (p.closest('[data-price-usd]')) return true;
    if (p.isContentEditable) return true;
    return false;
  }

  function convertText(text, lang) {
    if (lang !== 'ru' || !rate) return text;
    let out = String(text);
    // $1,990 USD / $490 USD / $39
    out = out.replace(/$s?([0-9][0-9,]*(?:.[0-9]+)?)(s*USD)?/g, (m, num) => {
      const usd = Number(String(num).replace(/,/g, ''));
      if (!usd) return m;
      return formatRub(usd) || m;
    });
    // USD 1,990
    out = out.replace(/USDs*([0-9][0-9,]*(?:.[0-9]+)?)/g, (m, num) => {
      const usd = Number(String(num).replace(/,/g, ''));
      if (!usd) return m;
      return formatRub(usd) || m;
    });
    // desde 490 USD etc left over
    out = out.replace(/([0-9][0-9,]*(?:.[0-9]+)?)s*USD/g, (m, num) => {
      const usd = Number(String(num).replace(/,/g, ''));
      if (!usd) return m;
      return formatRub(usd) || m;
    });
    return out;
  }

  function restoreOriginalTextNodes() {
    document.querySelectorAll('[data-price-original-text]').forEach((el) => {
      // handled via stored originals on text nodes not possible; we use a data attr on elements
    });
  }

  function applyToTextNodes(lang) {
    const root = document.body;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !/$|USD/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        if (shouldSkip(node)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      if (!node.__priceOriginal) node.__priceOriginal = node.nodeValue;
      node.nodeValue = (lang === 'ru') ? replacePricesInText(node.__priceOriginal, 'ru') : node.__priceOriginal;
    });
  }

  // Reemplaza precios sueltos en texto (FAQ/chat/respuestas) cuando el idioma es RU.
  function replacePricesInText(text, lang) {
    if (lang !== 'ru' || !rate) return text;
    return String(text)
      .replace(/\$\s?([0-9][0-9,]*(?:\.[0-9]+)?)\s*(?:USD)?/g, (m, num) => {
        const usd = Number(String(num).replace(/,/g, ''));
        if (!usd) return m;
        return formatRub(usd) || m;
      })
      .replace(/USD\s?\$?\s?([0-9][0-9,]*(?:\.[0-9]+)?)/g, (m, num) => {
        const usd = Number(String(num).replace(/,/g, ''));
        if (!usd) return m;
        return formatRub(usd) || m;
      });
  }

  window.SEDERG_CURRENCY = {
    getRate: () => rate,
    fetchRate,
    formatRub,
    formatUsd,
    applyAll,
    replacePricesInText,
  };

  let scheduled = null;
  function scheduleApply() {
    if (scheduled) return;
    scheduled = setTimeout(() => {
      scheduled = null;
      applyAll(getLang());
    }, 50);
  }

  async function sync() {
    const lang = getLang();
    if (lang === 'ru') await fetchRate();
    applyAll(lang);

    // Observar mensajes del chat / cambios dinámicos.
    const obs = new MutationObserver(() => { if (getLang() === 'ru') scheduleApply(); });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  window.addEventListener('sederg:lang', (e) => {
    const lang = e?.detail?.lang || getLang();
    if (lang === 'ru') {
      fetchRate().then(() => applyAll('ru'));
    } else {
      applyAll(lang);
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync);
  else sync();
})();
