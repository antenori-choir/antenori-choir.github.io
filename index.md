---
layout: null
permalink: /
sitemap: false
---
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, follow">
    <title>Antènori</title>
    <script>
      // sceglie la lingua: prima l'ultima scelta fatta col selettore,
      // altrimenti la lingua del browser (italiano se è italiano, inglese negli altri casi)
      (function () {
        var lang = null;
        try { lang = localStorage.getItem('lang'); } catch (e) {}
        if (lang !== 'it' && lang !== 'en') {
          var l = (navigator.languages && navigator.languages[0]) || navigator.language || '';
          lang = /^it/i.test(l) ? 'it' : 'en';
        }
        window.location.replace('/' + lang + '/' + window.location.hash);
      })();
    </script>
    <noscript><meta http-equiv="refresh" content="0; url=/it/"></noscript>
  </head>
  <body>
    <p><a href="/it/">Italiano</a> · <a href="/en/">English</a></p>
  </body>
</html>
