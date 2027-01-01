import React, { ReactNode } from 'react';
import { Box } from '@mui/material';
import Footer from '../Footer';
import TestCta from '../TestCta';

interface ContentPageProps {
  header: ReactNode;
  children: ReactNode;
}

/** Shared frame: header band, white body, invitation to the test, footer. */
export default function ContentPage({ header, children }: ContentPageProps) {
  return (
    <>
      {header}
      {/* Tall enough that the footer stays out of view while a body loads. */}
      <Box sx={{ flex: 1, minHeight: '70vh', bgcolor: '#fff' }}>{children}</Box>
      <TestCta />
      <Footer />
    </>
  );
}
