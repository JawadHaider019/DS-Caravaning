'use client';

import { useState, useEffect } from 'react';
import { siteContent } from '@/data/content';

/**
 * Assembles the email address on the client side so bots scraping
 * the static HTML source do not see a plain-text email address.
 */
export function useEmailLink() {
  const [emailAddress, setEmailAddress] = useState('');

  useEffect(() => {
    const { user, domain } = siteContent.email;
    setEmailAddress(`${user}@${domain}`);
  }, []);

  const mailtoHref = emailAddress
    ? `mailto:${emailAddress}?subject=${encodeURIComponent(siteContent.email.subject)}`
    : '#kontakt';

  return { emailAddress, mailtoHref };
}
