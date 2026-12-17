// (v0.26.66) 정책 문서 언어: ?lang=en|ja|ko (ja 는 영어로), 앱 안에서는 ?embed=1 로 언어 전환 줄 숨김
(function () {
  const q = new URLSearchParams(location.search);
  let lang = q.get('lang') || (navigator.language || 'ko').slice(0, 2);
  if (lang !== 'ko') lang = 'en';
  document.querySelectorAll('section[lang]').forEach((s) => s.classList.toggle('on', s.getAttribute('lang') === lang));
  document.documentElement.lang = lang;
  if (q.get('embed')) document.body.classList.add('embed');
})();
