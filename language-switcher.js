$(document).ready(function () {

  $('#langSelect').select2({
    placeholder: "Search language",
    minimumResultsForSearch: 0,
    dropdownAutoWidth: true,
    width: 'resolve'
  });

  $('#langSelect').on('change', function () {
    const lang = $(this).val();
    if (!lang) return;

    // ✅ cookie-based persistence (NO localStorage)
    document.cookie = `siteLanguage=${lang}; path=/; max-age=31536000`;

    applyLanguage(lang);
  });

  function applyLanguage(lang) {
    const gt = document.querySelector('.goog-te-combo');
    if (gt) {
      gt.value = lang;
      gt.dispatchEvent(new Event('change'));
    }
  }
});

function googleTranslateElementInit() {
  new google.translate.TranslateElement(
    { pageLanguage: 'en', autoDisplay: false },
    'google_translate_element'
  );
}
