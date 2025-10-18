import { useBalance } from 'wagmi';
import type { Address, Chain } from 'viem';

export interface ChainBalance {
  chain: Chain;
  balance?: bigint;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Hook to fetch balance for a specific chain
 * @param address - The wallet address to fetch balance for
 * @param chain - The chain to fetch balance from
 * @returns Chain balance with loading and error states
 */
export function useChainBalance(address: Address | undefined, chain: Chain): ChainBalance {
  const { data, isLoading, error } = useBalance({
    address,
    chainId: chain.id,
  });

  return {
    chain,
    balance: data?.value,
    isLoading,
    error: error as Error | null,
  };
}

/**
 * Hook to fetch balances across multiple chains for a given address
 * Note: For dynamic chains, use useChainBalance individually in parent component
 * This example demonstrates usage with 4 known chains
 * @param address - The wallet address to fetch balances for
 * @param chains - Array of exactly 4 chains to fetch balances from
 * @returns Array of chain balances with loading and error states
 */
export function useMultichainBalances(address: Address | undefined, chains: [Chain, Chain, Chain, Chain]): ChainBalance[] {
  const balance0 = useBalance({ address, chainId: chains[0]?.id });
  const balance1 = useBalance({ address, chainId: chains[1]?.id });
  const balance2 = useBalance({ address, chainId: chains[2]?.id });
  const balance3 = useBalance({ address, chainId: chains[3]?.id });

  return [
    {
      chain: chains[0],
      balance: balance0.data?.value,
      isLoading: balance0.isLoading,
      error: balance0.error as Error | null,
    },
    {
      chain: chains[1],
      balance: balance1.data?.value,
      isLoading: balance1.isLoading,
      error: balance1.error as Error | null,
    },
    {
      chain: chains[2],
      balance: balance2.data?.value,
      isLoading: balance2.isLoading,
      error: balance2.error as Error | null,
    },
    {
      chain: chains[3],
      balance: balance3.data?.value,
      isLoading: balance3.isLoading,
      error: balance3.error as Error | null,
    },
  ];
}

