import { Link, Stack } from '@mui/material';
import React, { ReactNode } from 'react';
import { useT } from '../i18n/useLangContext';
import { INK } from '../theme';

function FooterLink({ children, href }: { href: string; children?: ReactNode }) {
  return (
    <Link href={href} target="_blank" underline="hover" rel="noopener" color="inherit">
      {children}
    </Link>
  );
}

export default function Footer() {
  const t = useT();
  return (
    <Stack
      component="footer"
      direction="row"
      spacing={4}
      sx={{ bgcolor: INK, color: '#fff', py: 3, justifyContent: 'center', fontSize: 14, fontWeight: 700 }}
    >
      <FooterLink href="https://www.predatorray.me">{t.footer_author}</FooterLink>
      <FooterLink href="https://github.com/predatorray/poker-bti">{t.footer_source}</FooterLink>
    </Stack>
  );
}
