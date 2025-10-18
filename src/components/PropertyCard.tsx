import { useLanguage } from '../contexts/LanguageContext';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useCampaignDetails } from '../hooks/useCampaignDetails';
import { useUserShares } from '../hooks/useUserShares';
import { useIsRegistered } from '../hooks/useIsRegistered';
import { useUSDCBalance } from '../hooks/useUSDCBalance';
import { useRegisterPublicKey } from '../hooks/useRegisterPublicKey';
import { useApproveUSDC } from '../hooks/useApproveUSDC';
import { useContribute } from '../hooks/useContribute';
import { formatCLP, calculateProgress, formatUSDC, parseUSDC } from '../utils/usdc';
import { generateMockPublicKey, generateEncryptedCoordinates } from '../utils/encryption';

interface PropertyCardProps {
  campaignId: number;
}

export default function PropertyCard({ campaignId }: PropertyCardProps) {
  const { t } = useLanguage();
  const { address, isConnected } = useAccount();
  const { campaign, isLoading: campaignLoading, isError: campaignError, refetch: refetchCampaign } = useCampaignDetails(campaignId);
  const { shares, isLoading: sharesLoading, refetch: refetchShares } = useUserShares(campaignId);
  const { isRegistered, refetch: refetchRegistered } = useIsRegistered(campaign?.shareToken);
  const { balance: usdcBalance, refetch: refetchBalance } = useUSDCBalance();
  
  const [amount, setAmount] = useState('');
  const [currentStep, setCurrentStep] = useState<'idle' | 'register' | 'approve' | 'contribute' | 'success'>('idle');
  const [error, setError] = useState('');
  const [approvalCompleted, setApprovalCompleted] = useState(false);
  
  const registerHook = useRegisterPublicKey(campaign?.shareToken);
  const approveHook = useApproveUSDC();
  const contributeHook = useContribute();

  // Reset to idle when transaction succeeds
  useEffect(() => {
    if (registerHook.isSuccess) {
      refetchRegistered();
      setCurrentStep('idle');
      setError('');
    }
  }, [registerHook.isSuccess, refetchRegistered]);

  useEffect(() => {
    if (approveHook.isSuccess) {
      setApprovalCompleted(true);
      setCurrentStep('idle');
      setError('');
    }
  }, [approveHook.isSuccess]);

  useEffect(() => {
    if (contributeHook.isSuccess) {
      setCurrentStep('success');
      setError('');
      setAmount('');
      setApprovalCompleted(false);
      refetchShares();
      refetchBalance();
      refetchCampaign();
    }
  }, [contributeHook.isSuccess, refetchShares, refetchBalance, refetchCampaign]);

  // Handle errors
  useEffect(() => {
    if (registerHook.error) {
      setError(t('propertyCard.errors.registerKey'));
      setCurrentStep('idle');
    }
  }, [registerHook.error, t]);

  useEffect(() => {
    if (approveHook.error) {
      setError(t('propertyCard.errors.approveUSDC'));
      setCurrentStep('idle');
    }
  }, [approveHook.error, t]);

  useEffect(() => {
    if (contributeHook.error) {
      setError(t('propertyCard.errors.contribute'));
      setCurrentStep('idle');
    }
  }, [contributeHook.error, t]);

  if (campaignLoading) {
    return (
      <div className="bg-card/80 rounded-lg overflow-hidden shadow-lg border border-border animate-pulse">
        <div className="h-48 w-full bg-secondary" />
        <div className="p-6 space-y-4">
          <div className="h-6 bg-secondary rounded w-3/4" />
          <div className="h-4 bg-secondary rounded w-1/2" />
          <div className="h-4 bg-secondary rounded w-full" />
          <div className="h-4 bg-secondary rounded w-full" />
          <div className="space-y-2">
            <div className="h-4 bg-secondary rounded" />
            <div className="h-4 bg-secondary rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (campaignError || !campaign) {
    return (
      <div className="bg-card/80 rounded-lg overflow-hidden shadow-lg border border-border p-6">
        <p className="text-red-500 text-center">{t('propertyCard.errors.loadingCampaign')}</p>
      </div>
    );
  }

  const progress = calculateProgress(campaign.totalRaised, campaign.totalAmount);
  const roiPercent = Number(campaign.roi) / 100;
  const userSharesFormatted = formatUSDC(shares);
  const availableTokensNum = Number(formatUSDC(campaign.totalAmount - campaign.totalRaised));
  const totalTokensNum = Number(formatUSDC(campaign.totalAmount));

  const validateAmount = (): boolean => {
    if (!amount || parseFloat(amount) <= 0) {
      setError(t('propertyCard.errors.validAmount'));
      return false;
    }

    const amountBigInt = parseUSDC(amount);

    if (amountBigInt > usdcBalance) {
      setError(t('propertyCard.errors.insufficientBalance'));
      return false;
    }

    if (amountBigInt > campaign.totalAmount - campaign.totalRaised) {
      setError(t('propertyCard.errors.exceedsGoal'));
      return false;
    }

    setError('');
    return true;
  };

  const handleRegister = async () => {
    if (!address) return;
    
    try {
      setError('');
      setCurrentStep('register');
      const publicKey = generateMockPublicKey(address);
      await registerHook.registerPublicKey(publicKey.x, publicKey.y);
    } catch (err) {
      console.error(err);
    }
  };

  const handleApprove = async () => {
    if (!validateAmount()) return;
    
    try {
      setError('');
      setCurrentStep('approve');
      const amountBigInt = parseUSDC(amount);
      await approveHook.approve(amountBigInt);
    } catch (err) {
      console.error(err);
    }
  };

  const handleContribute = async () => {
    if (!address || !validateAmount()) return;
    
    try {
      setError('');
      setCurrentStep('contribute');
      const amountBigInt = parseUSDC(amount);
      const publicKey = generateMockPublicKey(address);
      const encryptedCoords = generateEncryptedCoordinates(
        amountBigInt,
        publicKey.x,
        publicKey.y
      );
      await contributeHook.contribute(campaignId, amountBigInt, encryptedCoords);
    } catch (err) {
      console.error(err);
    }
  };

  const handleMaxClick = () => {
    const maxAmount = usdcBalance < (campaign.totalAmount - campaign.totalRaised) 
      ? usdcBalance 
      : (campaign.totalAmount - campaign.totalRaised);
    setAmount(formatUSDC(maxAmount));
  };

  const isProcessing = registerHook.isPending || registerHook.isConfirming ||
                       approveHook.isPending || approveHook.isConfirming ||
                       contributeHook.isPending || contributeHook.isConfirming;

  return (
    <div className="bg-card/80 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-border">
      <div className="relative h-48 w-full">
        <Image
          src={campaign.imageLink}
          alt={campaign.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-2">
          {campaign.title}
        </h3>
        
        <div className="flex items-center text-muted-foreground text-sm mb-4">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {campaign.placeAddress}
        </div>
        
        <p className="text-sm text-muted-foreground mb-4">
          {campaign.description}
        </p>
        
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">{t('properties.totalPrice')}</span>
            <span className="text-lg font-bold text-foreground">{formatCLP(campaign.totalAmount)}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">{t('properties.tokensAvailable')}</span>
            <span className="text-sm font-semibold text-foreground">
              {availableTokensNum.toLocaleString('es-CL', { maximumFractionDigits: 2 })} / {totalTokensNum.toLocaleString('es-CL', { maximumFractionDigits: 2 })}
            </span>
          </div>
          
          <div className="w-full bg-secondary rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          
          <div className="flex justify-between items-center pt-2">
            <span className="text-sm text-muted-foreground">{t('properties.estimatedROI')}</span>
            <span className="text-lg font-bold text-green-600 dark:text-green-400">
              {roiPercent.toFixed(1)}%
            </span>
          </div>
          
          <div className="flex justify-between items-center pt-2 border-t border-border">
            <span className="text-sm text-muted-foreground">{t('properties.userShares')}</span>
            <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
              {sharesLoading ? '...' : `${parseFloat(userSharesFormatted).toLocaleString('es-CL', { maximumFractionDigits: 2 })} tokens`}
            </span>
          </div>
        </div>
        
        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          </div>
        )}

        {/* Approving Message */}
        {currentStep === 'approve' && (approveHook.isPending || approveHook.isConfirming) && (
          <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md">
            <p className="text-sm text-blue-600 dark:text-blue-400">
              {t('propertyCard.messages.approvingTokens')}
            </p>
          </div>
        )}

        {/* Success Message */}
        {currentStep === 'success' && (
          <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
            <p className="text-sm text-green-600 dark:text-green-400">{t('propertyCard.messages.contributionSuccess')}</p>
          </div>
        )}

        {!isConnected ? (
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-md">
            <p className="text-sm text-yellow-800 dark:text-yellow-400 text-center">
              {t('propertyCard.messages.connectWallet')}
            </p>
          </div>
        ) : !isRegistered ? (
          <div className="space-y-3">
            <button
              onClick={handleRegister}
              disabled={isProcessing}
              className="w-full bg-primary text-primary-foreground font-semibold py-3 px-6 rounded-md hover:bg-primary/90 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentStep === 'register' && registerHook.isConfirming
                ? t('propertyCard.states.confirming')
                : currentStep === 'register' && registerHook.isPending
                ? t('propertyCard.states.registering')
                : t('propertyCard.actions.registerKey')}
            </button>
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md">
              <p className="text-xs text-blue-800 dark:text-blue-300">
                <span className="font-semibold">{t('propertyCard.messages.whyRegister')}</span> {t('propertyCard.messages.registerExplanation')}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <input
                  type="number"
                  placeholder={t('propertyCard.placeholders.amount')}
                  min="0"
                  step="0.01"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    setApprovalCompleted(false);
                  }}
                  disabled={isProcessing}
                  className="w-full bg-background border border-border text-foreground font-medium py-3 px-4 pr-16 rounded-md focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200 disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={handleMaxClick}
                  disabled={isProcessing}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary/10 text-primary font-semibold text-xs py-1.5 px-3 rounded hover:bg-primary/20 transition-colors duration-200 disabled:opacity-50"
                >
                  {t('propertyCard.actions.max')}
                </button>
              </div>
            </div>
            
            {!approvalCompleted ? (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleApprove}
                  disabled={!amount || isProcessing}
                  className="bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  {currentStep === 'approve' && approveHook.isConfirming
                    ? t('propertyCard.states.confirming')
                    : currentStep === 'approve' && approveHook.isPending
                    ? t('propertyCard.states.approving')
                    : t('propertyCard.actions.approveUSDC')}
                </button>
                
                <button
                  onClick={handleContribute}
                  disabled={!amount || isProcessing}
                  className="bg-primary text-primary-foreground font-semibold py-2.5 px-4 rounded-md hover:bg-primary/90 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  {currentStep === 'contribute' && contributeHook.isConfirming
                    ? t('propertyCard.states.confirming')
                    : currentStep === 'contribute' && contributeHook.isPending
                    ? t('propertyCard.states.contributing')
                    : t('propertyCard.actions.invest')}
                </button>
              </div>
            ) : (
              <button
                onClick={handleContribute}
                disabled={!amount || isProcessing}
                className="w-full bg-primary text-primary-foreground font-semibold py-2.5 px-4 rounded-md hover:bg-primary/90 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                {currentStep === 'contribute' && contributeHook.isConfirming
                  ? t('propertyCard.states.confirming')
                  : currentStep === 'contribute' && contributeHook.isPending
                  ? t('propertyCard.states.contributing')
                  : t('propertyCard.actions.invest')}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

