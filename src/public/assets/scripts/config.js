// Deployment settings of the landing page. Change them here, not in main.js.
// apiBaseUrl: origin of rumbo-api, without a trailing slash. Its CORS_ALLOWED_ORIGINS must include this page.
//   Served from localhost (or opened as a file) the page uses the local API; published, it uses the one on Render.
// teamVideoUrl: public embed URL of the team presentation.
// productVideoUrl: public URL of the product video; while it is empty the page says the video is in preparation.
// webAppUrl: sign-in page of the clinic administration web app.
// androidAppUrl: download of the Android app (asset rumbo-ar.apk of the latest mobile release).
// requestTimeoutMs: the free Render instance sleeps when idle and its first answer can take about a minute.
(() => {
  const local = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  window.RUMBO_CONFIG = Object.freeze({
    apiBaseUrl: local ? 'http://localhost:8080' : 'https://rumbo-api-demo.onrender.com',
    productVideoUrl: 'https://www.youtube-nocookie.com/embed/NCcmgcXqM78?autoplay=1&rel=0',
    teamVideoUrl: 'https://www.youtube-nocookie.com/embed/UTTKaJd_w30?autoplay=1&rel=0',
    webAppUrl: 'https://rumbo-web-rho.vercel.app/login',
    androidAppUrl: 'https://github.com/arquitecturas-software-emergentes-9061/rumbo-mobile-application/releases/latest/download/rumbo-ar.apk',
    requestTimeoutMs: 70000
  });
})();
