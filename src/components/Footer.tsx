import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Footer() {
  const { t } = useLanguage();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const creators = [
    {
      name: 'Carlos Baeza',
      twitter: 'https://twitter.com/cjbaezilla'
    },
    {
      name: 'Cristian "Cabs"',
      twitter: 'https://twitter.com/CaBsCrypto'
    },
    {
      name: 'Alonso Toledo',
      twitter: 'https://twitter.com/enschile'
    }
  ];

  // Esperar a que el componente esté montado en el cliente
  useEffect(() => {
    setMounted(true);
  }, []);

  const logoSrc = resolvedTheme === 'dark' 
    ? '/img/avaxstate.png' 
    : '/img/avaxstate_black.png';

  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Creators Section */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {mounted && (
              <Image 
                key={resolvedTheme}
                src={logoSrc}
                alt="Avax State Logo" 
                width={144}
                height={144}
                className="w-36 h-36 object-contain flex-shrink-0"
              />
            )}
            {!mounted && (
              <div className="w-36 h-36 flex-shrink-0" />
            )}
            <div className="text-center md:text-left">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {t('footer.createdBy')}
              </h3>
              <div className="flex flex-col items-center md:items-start gap-3">
                {creators.map((creator, index) => (
                  <a
                    key={index}
                    href={creator.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center gap-2"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    <span>{creator.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Hackathon Section */}
          <div className="text-center md:text-right">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              {t('footer.presentedAt')}
            </h3>
            <a
              href="https://build.avax.network/hackathons/fee3868e-7c57-46bb-b59d-96476f58638c"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200 font-medium"
            >
              {t('footer.hackathonName')}
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

