import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import MockUSDCABI from '../../public/abi/MockUSDC.json';

export function useApproveUSDC() {
  const mockUSDCAddress = process.env.NEXT_PUBLIC_MOCKUSDC_CONTRACT_ADDRESS as `0x${string}`;
  const fundraisingAddress = process.env.NEXT_PUBLIC_FUNDRAISING_CONTRACT_ADDRESS as `0x${string}`;
  
  const { writeContract, data: hash, error, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const approve = async (amount: bigint) => {
    writeContract({
      address: mockUSDCAddress,
      abi: MockUSDCABI,
      functionName: 'approve',
      args: [fundraisingAddress, amount],
    });
  };

  return {
    approve,
    isPending,
    isConfirming,
    isSuccess,
    error,
    hash,
  };
}

