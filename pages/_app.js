import * as React from 'react';
import Head from 'next/head';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { CacheProvider } from '@emotion/react';

import createEmotionCache from '../lib/createEmotionCache';
import theme from '../styles/theme';
import BackgroundProvider from '../components/BackgroundProvider';
import '../styles/globals.css';

const clientSideEmotionCache = createEmotionCache();

export default function App(props) {
  const { Component, emotionCache = clientSideEmotionCache, pageProps } = props;

  return (
    <CacheProvider value={emotionCache}>
      <Head>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
      </Head>

      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BackgroundProvider discovered={pageProps.backgrounds || []}>
          <Component {...pageProps} />
        </BackgroundProvider>
      </ThemeProvider>
    </CacheProvider>
  );
}