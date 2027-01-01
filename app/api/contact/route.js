import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { kanalLeada, KANAL, SKAD_O_NAS_WIESZ } from '@/lib/attribution';
import { pageType } from '@/lib/track';

// Make sure to add RESEND_API_KEY in .env.local or Vercel Environment Variables
const resend = new Resend(process.env.RESEND_API_KEY || 're_dummy_key_for_build');

// --- Antyspam -------------------------------------------------------------
// Każde zgłoszenie, które przejdzie tę trasę, staje się w Google Ads konwersją
// główną o wartości 1 000 zł (tag w Contact.jsx). Bez filtra pierwszy bot
// byłby pierwszą „konwersją” w koncie z zerem prawdziwych - i uczyłby
// licytację. Trzy tanie bramki, bez zewnętrznych usług:
// 1) honeypot `website` (pole poza ekranem) - boty wypełniają wszystko;
// 2) czas od wejścia na stronę < 3 s - człowiek tyle nie zdąży;
// 3) higiena e-maila + domeny tymczasowe + limit 3 zgłoszenia / 10 min / IP.
// Honeypot i tempo zwracają 200 { success, rejected } - bot widzi „sukces”,
// a klient NIE odpala konwersji (Contact.jsx sprawdza `rejected`).
// Cloudflare Turnstile świadomie pominięty: wymaga kluczy w Vercel.
const MIN_ELAPSED_MS = 3000;
const DISPOSABLE = ['mailinator.com', 'tempmail.com', 'temp-mail.org', 'guerrillamail.com', '10minutemail.com', 'yopmail.com', 'sharklasers.com', 'trashmail.com', 'getnada.com', 'dispostable.com'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 3;
// Pamięć instancji serverless - wystarcza na Vercel, bo zimny start i tak
// zeruje licznik rzadziej niż okno 10 min; nie jest to twarda ochrona.
const rate = new Map();
// Osobny kubełek na zapis odrzuceń: seria botów nie może zasypać arkusza
// ani zjadać limitu człowieka za tym samym IP.
const rejectLog = new Map();
function rejectLogAllowed(ip) {
  const now = Date.now();
  const hits = (rejectLog.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  hits.push(now);
  rejectLog.set(ip, hits);
  if (rejectLog.size > 5000) rejectLog.clear();
  return hits.length <= 2;
}
function rateLimited(ip) {
  const now = Date.now();
  const hits = (rate.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  hits.push(now);
  rate.set(ip, hits);
  if (rate.size > 5000) rate.clear();
  return hits.length > RATE_MAX;
}

// Pola atrybucji przepuszczane do maila i arkusza - tylko znaki bezpieczne,
// żeby gclid z reklamy nie mógł wstrzyknąć HTML-a do powiadomienia.
// 5.11.2026 (ATR v2.2, PLAN-v2 9.3): + first_referrer_host (sama domena
// odsyłacza z lib/attribution.js) i skad_o_nas_wiesz (opcjonalna deklaracja
// z Contact.jsx, tylko kody z listy).
const ATTR_FIELDS = ['lead_id', 'submitted_at', 'page_path', 'landing_path', 'first_seen', 'gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'consent_marketing', 'first_referrer_host', 'skad_o_nas_wiesz'];
const safe = (v, max = 200) => String(v ?? '').replace(/[<>"'`]/g, '').slice(0, max);
const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SKAD_KODY = new Map(SKAD_O_NAS_WIESZ.map((o) => [o.kod, o.pl]));

// Kolumny arkusza po ATR v2.2: pola z formularza + wyliczone tutaj, jednakowo dla
// każdego nadawcy (Contact.jsx, tryb zapasowy sprawdzarki AI) i dla wierszy odrzuconych.
// landing_page_type / page_type = ta sama klasyfikacja co page_type w GA4 (lib/track.js);
// kanal zastępuje dawną jedną kategorię „organiczne / bezpośrednie”.
function atrybucja(body) {
  const attr = Object.fromEntries(ATTR_FIELDS.map((k) => [k, safe(body[k])]));
  if (!SKAD_KODY.has(attr.skad_o_nas_wiesz)) attr.skad_o_nas_wiesz = '';
  attr.landing_page_type = attr.landing_path ? pageType(attr.landing_path) : '';
  attr.page_type = attr.page_path ? pageType(attr.page_path) : '';
  attr.kanal = kanalLeada(attr);
  return attr;
}

// Adres strony z formularza (1.01.2027). Arkusz ma stałe kolumny, więc adres idzie na początek wiadomości.
function zAdresem(body) {
  const adres = safe(body.adres_strony, 200).trim();
  const tekst = String(body.message ?? '');
  return { adres, wiadomosc: adres ? `Adres strony: ${adres}${tekst ? `\n\n${tekst}` : ''}` : tekst };
}

// Ślad odrzuconego zgłoszenia: log runtime'u (Vercel → Logs) i, jeśli jest
// arkusz, wiersz ze statusem `rejected:<powód>`. Awaria zapisu nie może
// zmienić odpowiedzi dla bota, stąd pusty catch.
async function logRejected(body, reason, ip) {
  const attr = atrybucja(body);
  console.warn(`LEAD_ODRZUCONY reason=${reason}; elapsed_ms=${safe(body.elapsed_ms, 12)}; lead_id=${attr.lead_id}; page_path=${attr.page_path}; gclid=${attr.gclid ? 'tak' : 'nie'}`);
  if (!process.env.LEADS_WEBHOOK_URL || !rejectLogAllowed(ip)) return;
  try {
    const r = await fetch(process.env.LEADS_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...attr, name: safe(body.name, 120), email: safe(body.email, 200), service: safe(body.service, 40), message: safe(zAdresem(body).wiadomosc, 2000), elapsed_ms: safe(body.elapsed_ms, 12), status: `rejected:${reason}` }),
      signal: AbortSignal.timeout(5000),
    });
    const j = await r.json().catch(() => null);
    if (!(r.ok && j && j.ok === true)) console.warn('Webhook arkusza (odrzucone): brak zapisu', r.status, j ? (j.error || 'ok=false') : 'odpowiedź nie-JSON');
  } catch (e) {
    console.warn('Webhook arkusza (odrzucone):', e && e.name);
  }
}

const POTWIERDZENIE = {
  pl: { temat: 'Dostaliśmy Twoje zapytanie', tresc: 'Dzień dobry,\n\ndziękujemy za wiadomość. Zapytanie jest u nas i odpowiemy w ciągu 24 godzin, 7 dni w tygodniu. Odpisze osoba, która robi SEO, a nie handlowiec.\n\nJeśli sprawa jest pilna, zadzwoń: 518 815 055. Możesz też odpowiedzieć na tę wiadomość.\n\nAI SEO COMPANY\nul. Grzybowska 5A, 00-132 Warszawa\n\nTa wiadomość potwierdza wysłanie formularza na ai-seo-company.pl. Jeśli to nie Ty, zignoruj ją.' },
  en: { temat: 'We have received your enquiry', tresc: 'Hello,\n\nthank you for your message. We have your enquiry and will reply within 24 hours, 7 days a week. You will hear from the person who does the SEO work, not from a salesperson.\n\nIf it is urgent, call +48 518 815 055 or simply reply to this email.\n\nAI SEO COMPANY\nul. Grzybowska 5A, 00-132 Warsaw, Poland\n\nThis email confirms a form sent on ai-seo-company.pl. If it was not you, please ignore it.' },
  de: { temat: 'Ihre Anfrage ist bei uns eingegangen', tresc: 'Guten Tag,\n\nvielen Dank für Ihre Nachricht. Ihre Anfrage ist bei uns eingegangen, und wir antworten innerhalb von 24 Stunden an 7 Tagen die Woche. Es antwortet die Person, die das SEO umsetzt, kein Vertrieb.\n\nWenn es eilt, rufen Sie uns an: +48 518 815 055. Sie können auch direkt auf diese E-Mail antworten.\n\nAI SEO COMPANY\nul. Grzybowska 5A, 00-132 Warschau, Polen\n\nDiese E-Mail bestätigt ein Formular auf ai-seo-company.pl. Falls Sie es nicht gesendet haben, ignorieren Sie sie bitte.' },
};

export async function POST(request) {
  // Wersja niemiecka (18.11.2026): formularz z /de wysyła lang: 'de' (page_path też zaczyna się od /de).
  // Tylko dla DE: komunikaty błędów po niemiecku, znacznik [DE] w temacie maila, pole lang w arkuszu.
  // Dla PL i EN odpowiedzi i treść maila bez zmian.
  let jezykDe = false;
  try {
    const body = await request.json();
    jezykDe = body.lang === 'de' || /^\/de(\/|$)/.test(String(body.page_path || ''));
    const { name, email, service, message } = body;
    const { adres, wiadomosc } = zAdresem(body);

    if (!name || !email) {
      return NextResponse.json(
        { error: jezykDe ? 'Bitte füllen Sie die Pflichtfelder aus.' : 'Brak wymaganych pól formularza.' },
        { status: 400 }
      );
    }

    // Ciche odrzucenia (bot dostaje 200, konwersja nie odpala). Odrzucenie
    // nie może jednak znikać bez śladu: jeśli filtr kiedyś trafi człowieka,
    // to przy 1-3 leadach miesięcznie tracimy realnego klienta i nie mamy
    // czym tego udowodnić. Dlatego wpis do logu i wiersz w arkuszu z flagą -
    // bez maila i bez konwersji.
    const rejectReason = (typeof body.website === 'string' && body.website.trim() !== '')
      ? 'honeypot'
      : (Number.isFinite(body.elapsed_ms) && body.elapsed_ms >= 0 && body.elapsed_ms < MIN_ELAPSED_MS ? 'too_fast' : '');
    if (rejectReason) {
      const rejIp = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
      await logRejected(body, rejectReason, rejIp);
      return NextResponse.json({ success: true, rejected: true, reason: rejectReason }, { headers: { 'X-Lead-Status': 'rejected' } });
    }

    const emailNorm = String(email).trim().toLowerCase();
    if (!EMAIL_RE.test(emailNorm) || DISPOSABLE.includes(emailNorm.split('@')[1])) {
      return NextResponse.json({ error: jezykDe ? 'Bitte geben Sie eine gültige, dauerhafte E-Mail-Adresse an.' : 'Podaj poprawny, stały adres e-mail.' }, { status: 400 });
    }
    const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
    if (rateLimited(ip)) {
      return NextResponse.json({ error: jezykDe ? 'Zu viele Anfragen. Bitte versuchen Sie es in einigen Minuten erneut.' : 'Zbyt wiele zgłoszeń. Spróbuj ponownie za kilka minut.' }, { status: 429 });
    }

    const attr = atrybucja(body);
    const leadId = attr.lead_id || `srv-${Date.now().toString(36)}`;

    // Default to kontakt@ai-seo-company.pl for sending notifications.
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'kontakt@ai-seo-company.pl';

    // Notifications go to every address in this list. RESEND_TO_EMAIL overrides
    // the primary inbox, RESEND_TO_EMAIL_CC the additional ones; both accept a
    // comma-separated list. Kept as two variables rather than one so that setting
    // RESEND_TO_EMAIL in the hosting environment cannot silently drop the second
    // recipient. Deduplicated, so the same address listed twice still gets one copy.
    const primaryTo = process.env.RESEND_TO_EMAIL || 'f.sliwa@ai-seo-company.pl';
    const additionalTo = process.env.RESEND_TO_EMAIL_CC || 'filipsliwa.business.contact@gmail.com';

    const toEmails = [...new Set(
      [primaryTo, additionalTo]
        .flatMap(entry => entry.split(','))
        .map(address => address.trim())
        .filter(Boolean)
    )];

    // Blok maszynowy pod import konwersji offline do Google Ads (arkusz
    // „Leady PL-Search”: Google Click ID + czas + wartość). Klucz=wartość w
    // jednej linii, żeby dało się go skopiować bez ręcznego przepisywania.
    const leadData = `LEAD_DATA: lead_id=${leadId}; email=${emailNorm}; submitted_at=${attr.submitted_at}; gclid=${attr.gclid}; gbraid=${attr.gbraid}; wbraid=${attr.wbraid}; landing_path=${attr.landing_path}; first_seen=${attr.first_seen}; page_path=${attr.page_path}; utm_source=${attr.utm_source}; utm_medium=${attr.utm_medium}; utm_campaign=${attr.utm_campaign}; utm_term=${attr.utm_term}; utm_content=${attr.utm_content}; consent_marketing=${attr.consent_marketing}; kanal=${attr.kanal}; first_referrer_host=${attr.first_referrer_host}; landing_page_type=${attr.landing_page_type}; page_type=${attr.page_type}; skad_o_nas_wiesz=${attr.skad_o_nas_wiesz}`;
    // ATR v2.2: kanał z lib/attribution.js (kanalLeada), ten sam co w kolumnie `kanal` arkusza
    // (w mailu dla Ads zostaje dotychczasowy opis).
    const source = attr.kanal === KANAL.ads ? 'Google Ads (klik z reklamy)' : attr.kanal;
    const skadEtykieta = SKAD_KODY.get(attr.skad_o_nas_wiesz) || '';
    // A3b (PLAN-v2 6.17): zgłoszenie z trybu zapasowego sprawdzarki AI trzeba obsłużyć
    // ręcznie w 24 h, 7 dni w tygodniu (obietnica na stronie), więc odróżnia się już w temacie.
    const tematPrefix = (service === 'ai_check' ? '[Sprawdzarka AI - tryb zapasowy]' : '[Formularz Wyceny]') + (jezykDe ? ' [DE]' : '');

    // Trwały ślad leada MUSI powstać niezależnie od poczty. Wcześniej cała
    // trasa wisiała na jednym `await resend.emails.send`: gdy Resend zwrócił
    // błąd, leciało 500, użytkownik widział komunikat o awarii, webhook do
    // arkusza nie był wołany (stał NIŻEJ, za mailem), a konwersja nie odpalała.
    // Zgłoszenie znikało bez śladu. Przy 1-3 leadach miesięcznie to jedna
    // trzecia miesiąca w koszu. Kolejność jest teraz odwrotna: najpierw zapis,
    // potem poczta, a 500 leci dopiero gdy zawiodą OBA kanały.
    let zapisany = false;
    if (process.env.LEADS_WEBHOOK_URL) {
      try {
        const r = await fetch(process.env.LEADS_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...attr, lead_id: leadId, name: safe(name, 120), email: emailNorm, service: safe(service, 40), message: safe(wiadomosc, 2000), status: 'new', ...(jezykDe ? { lang: 'de' } : {}) }),
          signal: AbortSignal.timeout(8000),
        });
        // Apps Script zwraca 200 także przy odmowie (zły klucz, strona
        // logowania, wyjątek w skrypcie) - o zapisie decyduje dopiero {ok:true}.
        const j = await r.json().catch(() => null);
        zapisany = r.ok && !!j && j.ok === true;
        if (!zapisany) console.error('Webhook arkusza leadów: brak zapisu', r.status, j ? (j.error || 'ok=false') : 'odpowiedź nie-JSON (strona logowania/błędu Apps Script?)');
      } catch (e) {
        console.error('Webhook arkusza leadów:', e);
      }
    }

    const { data, error } = await resend.emails.send({
      from: `AI SEO COMPANY <${fromEmail}>`,
      to: toEmails,
      replyTo: emailNorm,
      subject: `${tematPrefix} Nowe zapytanie od: ${safe(name, 80)} · ${leadId.slice(0, 8)}`,
      html: `
        <h2>Nowe zapytanie ze strony AI SEO COMPANY</h2>
        <p><strong>Imię i Nazwisko:</strong> ${esc(name)}</p>
        <p><strong>E-mail:</strong> <a href="mailto:${esc(emailNorm)}">${esc(emailNorm)}</a></p>
        <p><strong>Pakiet:</strong> ${esc(service || 'Brak (Indywidualny)')}</p>${adres ? `
        <p><strong>Adres strony:</strong> ${esc(adres)}</p>` : ''}
        <p><strong>Źródło:</strong> ${esc(source)}${attr.landing_path ? ` · wejście: ${esc(attr.landing_path)}` : ''}${attr.first_referrer_host ? ` · odsyłacz: ${esc(attr.first_referrer_host)}` : ''}</p>${skadEtykieta ? `
        <p><strong>Skąd o nas wie (deklaracja):</strong> ${esc(skadEtykieta)}</p>` : ''}
        <br />
        <p><strong>Wiadomość:</strong></p>
        <p style="white-space: pre-wrap; background: #f4f4f5; padding: 16px; border-radius: 8px;">${esc(message || '-')}</p>
        <br />
        <p style="font-family: monospace; font-size: 12px; color: #6E6E73; word-break: break-all;">${esc(leadData)}</p>
      `,
    });

    if (error) {
      // Ostatnia deska ratunku: cały lead do logu runtime'u (Vercel →
      // Functions → Logs). Brzydkie, ale odzyskiwalne - lepsze niż cisza.
      // `leadData` niesie już gclid, więc da się z tego zrobić import offline.
      console.error('Błąd z API Resend:', error);
      console.error(`LEAD_ODZYSK ${leadData}; name=${safe(name, 120)}; service=${safe(service, 40)}; message=${safe(wiadomosc, 2000)}`);

      if (!zapisany) {
        // Oba kanały padły - dopiero teraz uczciwie mówimy o awarii.
        return NextResponse.json(
          { error: jezykDe ? 'Die Nachricht konnte nicht gesendet werden. Bitte schreiben Sie uns direkt: kontakt@ai-seo-company.pl' : `Nie udało się wysłać wiadomości (${error.message || 'błąd API'}). Skontaktuj się bezpośrednio: kontakt@ai-seo-company.pl` },
          { status: 500 }
        );
      }
      // Arkusz przyjął zgłoszenie - dla użytkownika to sukces i konwersja
      // odpala. Nie każemy mu wysyłać drugi raz czegoś, co już mamy.
    }

    // Potwierdzenie dla osoby, która wysłała formularz (30.12.2026, decyzja właściciela). Bez treści zgłoszenia
    // i bez imienia, żeby nikt nie rozsyłał przez formularz własnych tekstów na cudze adresy. Błąd wysyłki
    // nie zmienia odpowiedzi: zgłoszenie jest już zapisane.
    if (service !== 'ai_check') {
      try {
        const t = POTWIERDZENIE[jezykDe ? 'de' : /^\/en(\/|$)/.test(String(body.page_path || '')) ? 'en' : 'pl'];
        const { error: bladPotwierdzenia } = await resend.emails.send({
          from: `AI SEO COMPANY <${fromEmail}>`,
          to: [emailNorm],
          replyTo: 'kontakt@ai-seo-company.pl',
          subject: t.temat,
          text: t.tresc,
        });
        if (bladPotwierdzenia) console.warn('Potwierdzenie dla klienta:', bladPotwierdzenia.message || bladPotwierdzenia);
      } catch (e) {
        console.warn('Potwierdzenie dla klienta:', e && e.name);
      }
    }

    return NextResponse.json({ success: true, lead_id: leadId, id: data && data.id });
  } catch (error) {
    console.error('Błąd podczas przetwarzania zapytania:', error);
    return NextResponse.json(
      { error: jezykDe ? 'Es ist ein Serverfehler aufgetreten. Bitte versuchen Sie es später erneut.' : 'Wystąpił błąd serwera. Spróbuj ponownie później.' },
      { status: 500 }
    );
  }
}
