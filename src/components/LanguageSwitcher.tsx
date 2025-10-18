import { useLanguage } from '../contexts/LanguageContext';

// US Flag SVG Component
const USFlag = () => (
  <svg width="24" height="18" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="18" fill="#B22234"/>
    <path d="M0 0H24V1.38462H0V0Z" fill="white"/>
    <path d="M0 2.76923H24V4.15385H0V2.76923Z" fill="white"/>
    <path d="M0 5.53846H24V6.92308H0V5.53846Z" fill="white"/>
    <path d="M0 8.30769H24V9.69231H0V8.30769Z" fill="white"/>
    <path d="M0 11.0769H24V12.4615H0V11.0769Z" fill="white"/>
    <path d="M0 13.8462H24V15.2308H0V13.8462Z" fill="white"/>
    <path d="M0 16.6154H24V18H0V16.6154Z" fill="white"/>
    <rect width="10" height="9" fill="#3C3B6E"/>
  </svg>
);

// Spain Flag SVG Component
const SpainFlag = () => (
  <svg width="24" height="18" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="18" fill="#FFDA44"/>
    <rect width="24" height="4.5" fill="#D80027"/>
    <rect y="13.5" width="24" height="4.5" fill="#D80027"/>
  </svg>
);

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'es' : 'en');
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-full shadow-lg px-4 py-2 transition-all duration-200 border border-gray-200 dark:border-gray-600 hover:shadow-xl"
      aria-label={t('common.switchLanguage')}
    >
      <div className="w-6 h-6 flex items-center justify-center">
        {language === 'en' ? <USFlag /> : <SpainFlag />}
      </div>
      <span className="hidden sm:inline text-sm font-medium text-gray-700 dark:text-gray-200">
        {language === 'en' ? 'EN' : 'ES'}
      </span>
    </button>
  );
}

