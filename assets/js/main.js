// fade-in semplice
const elements = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
});

elements.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(20px)";
  el.style.transition = "all 0.6s ease";
  observer.observe(el);
});


// ===== EVENTI PASSATI =====
// il sito è statico: nasconde gli eventi passati anche senza ricostruirlo
const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' });
const eventRows = [...document.querySelectorAll('.event-row[data-date]')];
eventRows.forEach(row => {
  row.hidden = row.dataset.date < today;
});
const noEvents = document.querySelector('.no-events');
if (noEvents) noEvents.hidden = eventRows.some(row => !row.hidden);
const nextConcert = document.querySelector('[data-next-concert]');
if (nextConcert) nextConcert.hidden = !eventRows.some(row => !row.hidden);


// ===== AGGIUNGI AL CALENDARIO =====
// su Android apre Google Calendar, su tutti gli altri dispositivi il file .ics
if (/Android|CrOS/i.test(navigator.userAgent)) {
  document.querySelectorAll('.event-calendar[data-google]').forEach(link => {
    link.href = link.dataset.google;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });
}


// ===== MENU HAMBURGER =====
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-menu');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
  });
}


// ===== COOKIE CONSENT + GOOGLE ANALYTICS =====
const analyticsId = 'G-HF39W1H760';
const cookieBanner = document.getElementById('cookie-banner');
const cookieChoice = localStorage.getItem('cookie-consent');

function loadGoogleAnalytics() {
  if (window.googleAnalyticsLoaded) return;

  window.googleAnalyticsLoaded = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', analyticsId);
}

if (cookieChoice === 'accepted') {
  loadGoogleAnalytics();
} else if (!cookieChoice && cookieBanner) {
  cookieBanner.hidden = false;
}

if (cookieBanner) {
  cookieBanner.addEventListener('click', event => {
    const button = event.target.closest('[data-cookie-choice]');
    if (!button) return;

    const choice = button.dataset.cookieChoice;
    localStorage.setItem('cookie-consent', choice);
    cookieBanner.hidden = true;

    if (choice === 'accepted') {
      window[`ga-disable-${analyticsId}`] = false;
      loadGoogleAnalytics();
    }
  });
}


// pagina privacy: cancella la scelta e i cookie di Analytics, poi richiede il consenso
document.querySelectorAll('[data-cookie-reset]').forEach(button => {
  button.addEventListener('click', () => {
    localStorage.removeItem('cookie-consent');
    window[`ga-disable-${analyticsId}`] = true;
    const host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => n.startsWith('_ga')).forEach(name => {
      ['', `; domain=${host}`, `; domain=.${host}`].forEach(domain => {
        document.cookie = `${name}=; max-age=0; path=/${domain}`;
      });
    });
    if (cookieBanner) cookieBanner.hidden = false;
  });
});


// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="/#"], a[href^="/it/#"], a[href^="/en/#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');

    // se NON siamo in una pagina del sito, lascia comportamento normale
    if (!/^\/(it|en)\//.test(window.location.pathname) || /^\/(it|en)\/#/.test(href)) {
      // siamo già in /it/ o /en/ oppure torniamo lì: gestiamo lo scroll
      e.preventDefault();

      const id = href.split('#')[1];
      const target = document.getElementById(id);

      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        if (menu) menu.classList.remove('active');
      } else {
        // fallback: vai alla home
        window.location.href = href;
      }
    }
  });
});


// ===== SELETTORE LINGUA =====
// ricorda l'ultima lingua scelta: la usa la pagina iniziale (/) per reindirizzare
document.querySelectorAll('a.lang-switch').forEach(link => {
  link.addEventListener('click', () => {
    try { localStorage.setItem('lang', link.dataset.lang); } catch (e) {}
  });
});
