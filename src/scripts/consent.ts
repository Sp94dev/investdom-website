import * as CookieConsent from 'vanilla-cookieconsent';

// Consent Mode v2 (basic): nothing is sent to Google until the visitor accepts "Statystyki".
const GA_ID = 'G-XDW3BJ5BJ9';
const MAPS_EVENT = 'consent:maps';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    trackEvent: typeof trackEvent;
  }
}

window.dataLayer = window.dataLayer || [];
window.gtag =
  window.gtag ||
  function gtag() {
    // gtag.js expects the Arguments object itself, not an array.
    window.dataLayer.push(arguments);
  };

window.gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
});

let analyticsLoaded = false;

function loadAnalytics() {
  if (analyticsLoaded) return;
  analyticsLoaded = true;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
  window.gtag('consent', 'update', { analytics_storage: 'granted' });
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
}

function grantMaps() {
  if (document.documentElement.dataset.consentMaps === 'true') return;
  document.documentElement.dataset.consentMaps = 'true';
  window.dispatchEvent(new Event(MAPS_EVENT));
}

function applyConsent() {
  if (CookieConsent.acceptedCategory('analytics')) loadAnalytics();
  if (CookieConsent.acceptedCategory('maps')) grantMaps();
}

/** Sends a GA4 event only when analytics consent is accepted. No personal data should be passed. */
export function trackEvent(name: string, params: Record<string, string> = {}) {
  if (!CookieConsent.acceptedCategory('analytics')) return;
  loadAnalytics();
  window.gtag('event', name, params);
}

window.trackEvent = trackEvent;

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  if (event.target.closest('a[href^="tel:"]')) trackEvent('phone_click');
});

CookieConsent.run({
  mode: 'opt-in',
  autoShow: true,
  cookie: {
    name: 'cc_cookie',
    expiresAfterDays: 365,
    sameSite: 'Lax',
    path: '/',
  },
  categories: {
    necessary: { readOnly: true, enabled: true },
    analytics: {
      autoClear: {
        cookies: [{ name: '_ga' }, { name: /^_ga_/ }],
      },
    },
    maps: {},
  },
  language: {
    default: 'pl',
    translations: {
      pl: {
        consentModal: {
          label: 'Zgoda na pliki cookies',
          title: 'Ta strona używa plików cookies',
          description:
            'Używamy statystyk Google Analytics i osadzamy mapę Google. Obie usługi wczytujemy dopiero po Twojej zgodzie. Szczegóły znajdziesz w <a href="/polityka-prywatnosci" class="underline">polityce prywatności</a>.',
          acceptAllBtn: 'Akceptuję',
          acceptNecessaryBtn: 'Odrzucam',
          showPreferencesBtn: 'Ustawienia',
          closeIconLabel: 'Odrzuć i zamknij',
        },
        preferencesModal: {
          title: 'Ustawienia cookies',
          acceptAllBtn: 'Akceptuję',
          acceptNecessaryBtn: 'Odrzucam',
          savePreferencesBtn: 'Zapisz wybór',
          closeIconLabel: 'Zamknij',
          serviceCounterLabel: 'usługa|usługi',
          sections: [
            {
              title: 'Pliki cookies',
              description:
                'Pliki cookies to małe pliki zapisywane w przeglądarce. Swój wybór możesz zmienić w dowolnym momencie przyciskiem „Ustawienia cookies” w stopce strony.',
            },
            {
              title: 'Niezbędne',
              description: 'Zapamiętują Twój wybór w sprawie zgód. Nie można ich wyłączyć.',
              linkedCategory: 'necessary',
            },
            {
              title: 'Statystyki (Google Analytics)',
              description:
                'Pomagają sprawdzić, skąd przychodzą odwiedzający i które podstrony są oglądane. Google Analytics wczytujemy tylko po zgodzie.',
              linkedCategory: 'analytics',
            },
            {
              title: 'Mapy (Google Maps)',
              description:
                'Mapa dojazdu pochodzi od Google, która ustawia własne pliki cookies. Mapę wczytujemy po zgodzie albo po kliknięciu „Pokaż mapę”.',
              linkedCategory: 'maps',
            },
            {
              title: 'Więcej informacji',
              description:
                'Zasady przetwarzania danych opisuje <a href="/polityka-prywatnosci" class="underline">polityka prywatności</a>.',
            },
          ],
        },
      },
    },
  },
  onConsent: () => {
    applyConsent();
  },
  onChange: ({ changedCategories }) => {
    const analyticsRevoked = changedCategories.includes('analytics') && !CookieConsent.acceptedCategory('analytics');
    const mapsRevoked = changedCategories.includes('maps') && !CookieConsent.acceptedCategory('maps');

    if (analyticsRevoked) {
      window.gtag('consent', 'update', { analytics_storage: 'denied' });
    }
    // Scripts and iframes that already ran cannot be unloaded, so reload to drop them.
    if ((analyticsRevoked && analyticsLoaded) || (mapsRevoked && document.documentElement.dataset.consentMaps === 'true')) {
      location.reload();
      return;
    }
    applyConsent();
  },
});
