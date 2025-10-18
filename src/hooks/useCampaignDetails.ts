import { useReadContract, useChainId } from 'wagmi';
import FundraisingABI from '../../public/abi/Fundraising.json';

export interface Campaign {
  title: string;
  imageLink: string;
  description: string;
  placeAddress: string;
  totalAmount: bigint;
  creator: string;
  roi: bigint;
  availableTokens: bigint;
  active: boolean;
  shareToken: string;
  totalRaised: bigint;
}

export function useCampaignDetails(campaignId: number | undefined) {
  const chainId = useChainId();
  const fundraisingAddress = process.env.NEXT_PUBLIC_FUNDRAISING_CONTRACT_ADDRESS as `0x${string}`;

  const { data, isError, isLoading, refetch } = useReadContract({
    address: fundraisingAddress,
    abi: FundraisingABI,
    functionName: 'getCampaign',
    args: campaignId !== undefined ? [BigInt(campaignId)] : undefined,
    chainId,
    query: {
      enabled: campaignId !== undefined,
    },
  });

  return {
    campaign: data as Campaign | undefined,
    isLoading,
    isError,
    refetch,
  };
}

