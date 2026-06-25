// i18n.js - simple internationalization utility
window.i18n = (function() {
  const defaultLang = 'en';
  let currentLang = localStorage.getItem('lang') || defaultLang;
  let messages = {};
  let initPromise = null;

  async function load(lang) {
    try {
      const response = await fetch(`locales/${lang}.json`);
      messages = await response.json();
      currentLang = lang;
      localStorage.setItem('lang', lang);
      
      // Update document settings
      document.documentElement.lang = lang;
      if (lang === 'ar') {
        document.documentElement.dir = 'rtl';
      } else {
        document.documentElement.dir = 'ltr';
      }

      // Sync the global dropdown value if it exists
      const select = document.getElementById('langSelect');
      if (select) {
        select.value = lang;
      }
    } catch (e) {
      console.error('Failed to load locale', lang, e);
    }
  }

  function init() {
    if (!initPromise) {
      initPromise = load(currentLang);
    }
    return initPromise;
  }

  function t(key, params) {
    const parts = key.split('.');
    let value = messages;
    for (const part of parts) {
      if (value && part in value) {
        value = value[part];
      } else {
        return key; // fallback to key
      }
    }
    if (typeof value === 'string' && params) {
      for (const p in params) {
        value = value.replace(new RegExp(`\\{\\{${p}\\}\\}`, 'g'), params[p]);
      }
    }
    return value;
  }

  // Translate all elements with data-i18n attribute on the page
  function translatePage() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const translation = t(key);
      if (translation && translation !== key) {
        if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
          el.setAttribute('placeholder', translation);
        } else if (el.tagName === 'IMG' && el.hasAttribute('alt')) {
          el.setAttribute('alt', translation);
        } else {
          el.innerHTML = translation;
        }
      }
    });
  }

  return {
    init,
    load,
    t,
    translatePage,
    getLang: () => currentLang,
    setLang: async (lang) => {
      await load(lang);
      translatePage();
      if (typeof updateNav === 'function') {
        updateNav();
      }
      window.dispatchEvent(new Event('languagechange'));
    }
  };
})();
