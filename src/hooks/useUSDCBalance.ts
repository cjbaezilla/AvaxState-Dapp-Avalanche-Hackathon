import { useReadContract, useAccount, useChainId } from 'wagmi';
import MockUSDCABI from '../../public/abi/MockUSDC.json';

export function useUSDCBalance() {
  const chainId = useChainId();
  const mockUSDCAddress = process.env.NEXT_PUBLIC_MOCKUSDC_CONTRACT_ADDRESS as `0x${string}`;
  const { address } = useAccount();

  const { data, isError, isLoading, refetch } = useReadContract({
    address: mockUSDCAddress,
    abi: MockUSDCABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    chainId,
    query: {
      enabled: !!address,
    },
  });

  return {
    balance: (data as bigint) || 0n,
    isLoading,
    isError,
    refetch,
  };
}

