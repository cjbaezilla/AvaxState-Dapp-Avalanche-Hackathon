import '../styles/globals.css';
import '@rainbow-me/rainbowkit/styles.css';
import type { AppProps } from 'next/app';
import { useEffect, useState } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import { RainbowKitProvider, lightTheme, darkTheme, Locale } from '@rainbow-me/rainbowkit';

import { config, avalancheFujiChain } from '../wagmi';
import { LanguageProvider, useLanguage } from '../contexts/LanguageContext';
import { ThemeProvider, useTheme } from '../contexts/ThemeContext';

const client = new QueryClient();

function RainbowKitWithTheme({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();
  const { language } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const rainbowKitLocale: Locale = language === 'es' ? 'es-ES' : 'en-US';

  return (
    <RainbowKitProvider
      theme={mounted ? (resolvedTheme === 'dark' ? darkTheme() : lightTheme()) : undefined}
      initialChain={avalancheFujiChain}
      locale={rainbowKitLocale}
    >
      {children}
    </RainbowKitProvider>
  );
}

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={client}>
        <ThemeProvider>
          <LanguageProvider>
            <RainbowKitWithTheme>
              <Component {...pageProps} />
            </RainbowKitWithTheme>
          </LanguageProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export default MyApp;
