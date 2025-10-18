import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import FundraisingABI from '../../public/abi/Fundraising.json';
import { EncryptedCoordinates } from '../utils/encryption';

export function useContribute() {
  const fundraisingAddress = process.env.NEXT_PUBLIC_FUNDRAISING_CONTRACT_ADDRESS as `0x${string}`;
  
  const { writeContract, data: hash, error, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const contribute = async (
    campaignId: number,
    amount: bigint,
    encryptedCoords: EncryptedCoordinates
  ) => {
    writeContract({
      address: fundraisingAddress,
      abi: FundraisingABI,
      functionName: 'contribute',
      args: [
        BigInt(campaignId),
        amount,
        encryptedCoords.c1x,
        encryptedCoords.c1y,
        encryptedCoords.c2x,
        encryptedCoords.c2y,
      ],
    });
  };

  return {
    contribute,
    isPending,
    isConfirming,
    isSuccess,
    error,
    hash,
  };
}

