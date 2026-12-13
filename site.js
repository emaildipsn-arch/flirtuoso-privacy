// Italian or English: the saved choice, otherwise the browser language.
(function () {
  var KEY = 'flirtuoso.lang';
  var root = document.documentElement;

  function initial() {
    try {
      var saved = localStorage.getItem(KEY);
      if (saved === 'it' || saved === 'en') return saved;
    } catch (e) {
      // storage unavailable (private mode): fall back to the browser language
    }
    var first = (navigator.languages && navigator.languages[0]) || navigator.language || 'it';
    return /^it\b/i.test(first) ? 'it' : 'en';
  }

  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-set-lang') === lang));
    }
  }

  apply(initial());

  document.addEventListener('click', function (event) {
    var button = event.target.closest && event.target.closest('[data-set-lang]');
    if (!button) return;
    var lang = button.getAttribute('data-set-lang');
    apply(lang);
    try {
      localStorage.setItem(KEY, lang);
    } catch (e) {
      // the choice just won't be remembered
    }
  });
})();
