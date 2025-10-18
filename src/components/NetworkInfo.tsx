import { useLanguage } from '../contexts/LanguageContext';
import Image from 'next/image';

export default function NetworkInfo() {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto">
      <div>
        {/* Header */}
        <div className="text-center mb-12">
          <Image 
            src="/img/avaxstate.png" 
            alt={t('common.logo')} 
            width={256}
            height={256}
            className="w-64 h-64 mx-auto mb-2"
          />
          <p className="text-xl text-gray-300 mb-2">
            {t('home.subtitle')}
          </p>
          <p className="text-base text-gray-400 max-w-2xl mx-auto">
            {t('home.description')}
          </p>
        </div>
      </div>
    </div>
  );
}
