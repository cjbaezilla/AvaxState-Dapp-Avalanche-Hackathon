import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { defineChain } from 'viem';

export const avalancheFujiChain = defineChain({
  id: 43113,
  name: 'Avalanche Fuji C-Chain',
  nativeCurrency: {
    decimals: 18,
    name: 'Avalanche',
    symbol: 'AVAX',
  },
  rpcUrls: {
    default: {
      http: ['https://api.avax-test.network/ext/bc/C/rpc'],
      webSocket: ['wss://api.avax-test.network/ext/bc/C/ws'],
    },
  },
  blockExplorers: {
    default: { name: 'Snowtrace', url: 'https://subnets-test.avax.network/c-chain' },
  },
  testnet: true,
});

export const config = getDefaultConfig({
  appName: 'RainbowKit App',
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID || '',
  chains: [avalancheFujiChain],
  ssr: false,
});
