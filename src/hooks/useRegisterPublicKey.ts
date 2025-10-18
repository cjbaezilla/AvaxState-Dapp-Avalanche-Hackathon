import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import ShareTokenABI from '../../public/abi/ShareTokenEERC20.json';

export function useRegisterPublicKey(shareTokenAddress: string | undefined) {
  const { writeContract, data: hash, error, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const registerPublicKey = async (publicKeyX: bigint, publicKeyY: bigint) => {
    if (!shareTokenAddress) {
      throw new Error('Dirección del ShareToken no disponible');
    }

    writeContract({
      address: shareTokenAddress as `0x${string}`,
      abi: ShareTokenABI,
      functionName: 'registerPublicKey',
      args: [publicKeyX, publicKeyY],
    });
  };

  return {
    registerPublicKey,
    isPending,
    isConfirming,
    isSuccess,
    error,
    hash,
  };
}

