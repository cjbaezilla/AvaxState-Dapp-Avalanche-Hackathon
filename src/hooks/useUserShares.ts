import { useReadContract, useAccount, useChainId } from 'wagmi';
import FundraisingABI from '../../public/abi/Fundraising.json';

export function useUserShares(campaignId: number | undefined) {
  const chainId = useChainId();
  const fundraisingAddress = process.env.NEXT_PUBLIC_FUNDRAISING_CONTRACT_ADDRESS as `0x${string}`;
  const { address } = useAccount();

  const { data, isError, isLoading, refetch } = useReadContract({
    address: fundraisingAddress,
    abi: FundraisingABI,
    functionName: 'getUserShares',
    args: address && campaignId !== undefined ? [address, BigInt(campaignId)] : undefined,
    chainId,
    query: {
      enabled: !!address && campaignId !== undefined,
    },
  });

  return {
    shares: (data as bigint) || 0n,
    isLoading,
    isError,
    refetch,
  };
}

