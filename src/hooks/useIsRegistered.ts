import { useReadContract, useAccount, useChainId } from 'wagmi';
import ShareTokenABI from '../../public/abi/ShareTokenEERC20.json';

export function useIsRegistered(shareTokenAddress: string | undefined) {
  const { address } = useAccount();
  const chainId = useChainId();

  const { data, isError, isLoading, refetch } = useReadContract({
    address: shareTokenAddress as `0x${string}`,
    abi: ShareTokenABI,
    functionName: 'isUserRegistered',
    args: address ? [address] : undefined,
    chainId,
    query: {
      enabled: !!address && !!shareTokenAddress,
    },
  });

  return {
    isRegistered: (data as boolean) || false,
    isLoading,
    isError,
    refetch,
  };
}

