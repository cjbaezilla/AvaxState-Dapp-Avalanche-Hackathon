import type { NextPage } from 'next';
import Head from 'next/head';
import NetworkInfo from '../components/NetworkInfo';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PropertyCard from '../components/PropertyCard';
import MockUSDCBalance from '../components/MockUSDCBalance';
import { useLanguage } from '../contexts/LanguageContext';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useActiveCampaigns } from '../hooks/useActiveCampaigns';

function CampaignsGrid() {
  const { t } = useLanguage();
  const { campaignIds, isLoading, isError } = useActiveCampaigns();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-card/80 rounded-lg overflow-hidden shadow-lg border border-border animate-pulse">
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
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 text-lg">{t('campaigns.error')}</p>
        <p className="text-muted-foreground mt-2">{t('campaigns.errorDescription')}</p>
      </div>
    );
  }

  if (campaignIds.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-white text-lg">{t('campaigns.noCampaigns')}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {campaignIds.map((id) => (
        <PropertyCard key={id.toString()} campaignId={Number(id)} />
      ))}
    </div>
  );
}

const Home: NextPage = () => {
  const { t } = useLanguage();

  return (
    <div>
      <Head>
        <title>{t('home.title')}</title>
        <meta
          content={t('home.metaDescription')}
          name="description"
        />
        <meta name="keywords" content={t('home.metaKeywords')} />
        <meta name="author" content="AvaxState" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={t('home.title')} />
        <meta property="og:description" content={t('home.metaDescription')} />
        <meta property="og:site_name" content="AvaxState" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('home.title')} />
        <meta name="twitter:description" content={t('home.metaDescription')} />
        
      </Head>

      <Header />

      <main className="min-h-screen pt-32 pb-12 px-6">
        {/* Network Info */}
        <NetworkInfo />

        {/* Wallet Connection Section */}
        <section className="max-w-6xl mx-auto my-16">
          <div className="bg-card/80 p-8 rounded-lg border border-border shadow-md text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t('wallet.connect')}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              {t('wallet.description')}
            </p>
            <div className="flex justify-center items-center gap-4">
              <MockUSDCBalance />
              <ConnectButton />
            </div>
          </div>
        </section>

        {/* Properties Section */}
        <section className="max-w-6xl mx-auto my-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {t('properties.title')}
            </h2>
            <p className="text-lg text-white">
              {t('properties.subtitle')}
            </p>
          </div>

          <CampaignsGrid />
        </section>

        {/* eERC20 Security Section */}
        <section className="max-w-6xl mx-auto my-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {t('eerc20.title')}
            </h2>
            <p className="text-lg text-white mb-2">
              {t('eerc20.subtitle')}
            </p>
            <p className="text-base text-white max-w-2xl mx-auto">
              {t('eerc20.description')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card/80 p-6 rounded-lg border border-border shadow-md text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 mx-auto">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {t('eerc20.feature1Title')}
              </h3>
              <p className="text-muted-foreground">
                {t('eerc20.feature1Description')}
              </p>
            </div>

            <div className="bg-card/80 p-6 rounded-lg border border-border shadow-md text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 mx-auto">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {t('eerc20.feature2Title')}
              </h3>
              <p className="text-muted-foreground">
                {t('eerc20.feature2Description')}
              </p>
            </div>

            <div className="bg-card/80 p-6 rounded-lg border border-border shadow-md text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 mx-auto">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {t('eerc20.feature3Title')}
              </h3>
              <p className="text-muted-foreground">
                {t('eerc20.feature3Description')}
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
