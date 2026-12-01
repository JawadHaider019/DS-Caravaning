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
