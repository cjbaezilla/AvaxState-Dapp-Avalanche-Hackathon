import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Supported languages
export type Language = 'en' | 'es';

// Translation type structure
export interface Translations {
  common: {
    networkName: string;
    copy: string;
    tip: string;
    logo: string;
    switchLanguage: string;
  };
  theme: {
    light: string;
    dark: string;
    toggle: string;
  };
  home: {
    title: string;
    subtitle: string;
    description: string;
    hero: string;
    metaDescription: string;
    metaKeywords: string;
  };
  eerc20: {
    title: string;
    subtitle: string;
    description: string;
    feature1Title: string;
    feature1Description: string;
    feature2Title: string;
    feature2Description: string;
    feature3Title: string;
    feature3Description: string;
  };
  wallet: {
    connect: string;
    description: string;
  };
  properties: {
    title: string;
    subtitle: string;
    location: string;
    totalPrice: string;
    tokensAvailable: string;
    estimatedROI: string;
    userShares: string;
    investButton: string;
    property1: any;
    property2: any;
    property3: any;
  };
  footer: {
    createdBy: string;
    presentedAt: string;
    hackathonName: string;
  };
  campaigns: {
    loading: string;
    error: string;
    errorDescription: string;
    noCampaigns: string;
  };
  propertyCard: {
    errors: {
      validAmount: string;
      insufficientBalance: string;
      exceedsGoal: string;
      loadingCampaign: string;
      registerKey: string;
      approveUSDC: string;
      contribute: string;
    };
    states: {
      confirming: string;
      registering: string;
      approving: string;
      contributing: string;
    };
    actions: {
      registerKey: string;
      approveUSDC: string;
      invest: string;
      max: string;
    };
    messages: {
      connectWallet: string;
      approvingTokens: string;
      contributionSuccess: string;
      whyRegister: string;
      registerExplanation: string;
    };
    placeholders: {
      amount: string;
    };
  };
}

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => any;
  translations: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'condor-dapp-language';

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>('en');
  const [translations, setTranslations] = useState<Translations | null>(null);

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem(STORAGE_KEY) as Language | null;
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'es')) {
      setLanguageState(savedLanguage);
    }
  }, []);

  // Load translations when language changes
  useEffect(() => {
    const loadTranslations = async () => {
      try {
        const translations = await import(`../locales/${language}.json`);
        setTranslations(translations.default);
      } catch (error) {
        console.error(`Failed to load translations for ${language}:`, error);
      }
    };

    loadTranslations();
  }, [language]);

  // Save language preference to localStorage
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  };

  // Provide default translations to avoid null issues
  const defaultTranslations: Translations = {
    common: {
      networkName: '',
      copy: '',
      tip: '',
      logo: '',
      switchLanguage: '',
    },
    theme: {
      light: '',
      dark: '',
      toggle: '',
    },
    home: {
      title: '',
      subtitle: '',
      description: '',
      hero: '',
      metaDescription: '',
      metaKeywords: '',
    },
    eerc20: {
      title: '',
      subtitle: '',
      description: '',
      feature1Title: '',
      feature1Description: '',
      feature2Title: '',
      feature2Description: '',
      feature3Title: '',
      feature3Description: '',
    },
    wallet: {
      connect: '',
      description: '',
    },
    properties: {
      title: '',
      subtitle: '',
      location: '',
      totalPrice: '',
      tokensAvailable: '',
      estimatedROI: '',
      userShares: '',
      investButton: '',
      property1: {},
      property2: {},
      property3: {},
    },
    footer: {
      createdBy: '',
      presentedAt: '',
      hackathonName: '',
    },
    campaigns: {
      loading: '',
      error: '',
      errorDescription: '',
      noCampaigns: '',
    },
    propertyCard: {
      errors: {
        validAmount: '',
        insufficientBalance: '',
        exceedsGoal: '',
        loadingCampaign: '',
        registerKey: '',
        approveUSDC: '',
        contribute: '',
      },
      states: {
        confirming: '',
        registering: '',
        approving: '',
        contributing: '',
      },
      actions: {
        registerKey: '',
        approveUSDC: '',
        invest: '',
        max: '',
      },
      messages: {
        connectWallet: '',
        approvingTokens: '',
        contributionSuccess: '',
        whyRegister: '',
        registerExplanation: '',
      },
      placeholders: {
        amount: '',
      },
    },
  };

  // Translation function that supports dot notation
  const t = (key: string): any => {
    const keys = key.split('.');
    let value: any = translations || defaultTranslations;
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return key; // Return key if translation not found
      }
    }
    
    // Return the value as is (string, array, or any other type)
    return value !== undefined && value !== null ? value : key;
  };

  const value: LanguageContextType = {
    language,
    setLanguage,
    t,
    translations: translations || defaultTranslations,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// Custom hook to use language context
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

