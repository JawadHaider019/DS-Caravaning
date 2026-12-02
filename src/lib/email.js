import { siteContent } from '@/data/content';

/**
 * Single source for the contact address.
 *
 * The address is rendered into the static HTML everywhere it appears. An
 * earlier version assembled it in the browser to keep it out of the page
 * source, but that bought nothing: the address is published in the `mailto:`
 * href as soon as the page is interactive, and it is public in DNS and WHOIS
 * regardless. On the Impressum and the Datenschutzerklärung it also has to be
 * readable without JavaScript, since it is a mandatory disclosure that must be
 * permanently available (§ 5 DDG, Art. 13 DSGVO).
 */
export function getEmailAddress() {
  const { user, domain } = siteContent.email;
  return `${user}@${domain}`;
}

export function getMailtoHref(address = getEmailAddress()) {
  return `mailto:${address}?subject=${encodeURIComponent(siteContent.email.subject)}`;
}

/**
 * Where the "E-Mail schreiben" buttons point.
 *
 * `mailto:` is the correct default — it respects whatever mail client the
 * visitor actually uses — but on a device with no mail app registered Windows
 * answers it with a junk handler dialog ("Open Microsoft WinRT Storage API")
 * or silently does nothing. Setting `email.composeWith: 'gmail'` sends those
 * buttons to Gmail's compose window instead, pre-filled and in a new tab.
 *
 * Only the action buttons use this. Anywhere the address itself is printed —
 * the footer and contact pills, the Impressum, the Datenschutzerklärung — keeps
 * a plain `mailto:`, so the address stays copyable and the legal pages stay
 * usable without JavaScript and without a Google account.
 */
export function getComposeHref(address = getEmailAddress()) {
  if (siteContent.email.composeWith !== 'gmail') {
    return { href: getMailtoHref(address), external: false };
  }

  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: address,
    su: siteContent.email.subject,
  });

  return { href: `https://mail.google.com/mail/?${params.toString()}`, external: true };
}

/** True when the compose buttons leave the site (Gmail opens in a new tab). */
export const isComposeExternal = () => getComposeHref().external;

/** Spread onto an <a> to point it at the compose target with safe new-tab attrs. */
export function composeLinkProps(address) {
  const { href, external } = getComposeHref(address);
  return external ? { href, target: '_blank', rel: 'noopener noreferrer' } : { href };
}
