import { useReadContract, useChainId } from 'wagmi';
import FundraisingABI from '../../public/abi/Fundraising.json';

export function useActiveCampaigns() {
  const chainId = useChainId();
  const fundraisingAddress = process.env.NEXT_PUBLIC_FUNDRAISING_CONTRACT_ADDRESS as `0x${string}`;

  const { data, isError, isLoading, refetch } = useReadContract({
    address: fundraisingAddress,
    abi: FundraisingABI,
    functionName: 'getActiveCampaigns',
    chainId,
  });

  return {
    campaignIds: (data as bigint[]) || [],
    isLoading,
    isError,
    refetch,
  };
}

