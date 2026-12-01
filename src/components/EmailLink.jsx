import React from 'react';
import { getEmailAddress, getMailtoHref } from '@/lib/email';

/**
 * The contact address as a plain mailto link, rendered into the static HTML
 * at build time — no JavaScript required to read or use it.
 *
 * Used in running text (Impressum, Datenschutzerklärung). Surfaces with their
 * own markup — the header and footer buttons, the contact section — read the
 * address from `@/lib/email` directly instead.
 */
export const EmailLink = ({
  className = 'text-[#384808] font-semibold underline hover:text-[#889028] break-words',
}) => {
  const address = getEmailAddress();

  return (
    <a href={getMailtoHref(address)} className={className}>
      {address}
    </a>
  );
};
