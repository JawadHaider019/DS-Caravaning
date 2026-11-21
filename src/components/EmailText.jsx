'use client';

import React from 'react';
import { useEmailLink } from '@/lib/useEmailLink';

export const EmailText = () => {
  const { emailAddress, mailtoHref } = useEmailLink();

  return (
    <a href={mailtoHref} className="text-[#384808] font-semibold underline hover:text-[#889028]">
      {emailAddress || 'E-Mail wird geladen…'}
    </a>
  );
};
