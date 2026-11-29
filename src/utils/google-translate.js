let googleTranslateInitialized = false;

export const initGoogleTranslate = () => {
  if (googleTranslateInitialized) return;

  const translateElement = document.createElement('div');
  translateElement.style.display = 'none';
  document.body.insertBefore(translateElement, document.body.firstChild);

  const script = document.createElement('script');
  script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  script.async = true;
  document.head.appendChild(script);

  googleTranslateInitialized = true;
};

export const setGoogleTranslateLanguage = (lang) => {
  const combo = document.querySelector('.goog-te-combo');
  if (combo) {
    combo.value = lang;
    combo.dispatchEvent(new Event('change'));
  }
};