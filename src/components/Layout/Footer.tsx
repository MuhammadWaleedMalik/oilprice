import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { colors } from '../../data/colors/theme';
import { useLanguage } from '../../contexts/LanguageContext';
import { websiteInfo } from '../../data/website/info';

// Import language files
import enFooter from './en/footer.json';
import zhFooter from './zh/footer.json';
import jaFooter from './ja/footer.json';
import esFooter from './es/footer.json';

// Language map
const languageMap = {
  en: enFooter,
  zh: zhFooter,
  ja: jaFooter,
  es: esFooter,
};

const Footer = () => {
  const [footerContent, setFooterContent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { currentLanguage, changeLanguage, availableLanguages } = useLanguage();
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  useEffect(() => {
    const loadContent = () => {
      setIsLoading(true);
      try {
        const content = languageMap[currentLanguage?.code] ?? languageMap.en;
        setFooterContent(content.footer);
      } catch (err) {
        console.error(`Failed to load ${currentLanguage?.code} content:`, err);
        setFooterContent(languageMap.en.footer);
      } finally {
        setIsLoading(false);
      }
    };
    loadContent();
  }, [currentLanguage]);

  const handleLanguageChange = (languageCode) => {
    changeLanguage(languageCode);
    setTimeout(() => setIsLanguageOpen(false), 200);
  };

  if (isLoading || !footerContent) {
    return null; // Or a loading state if desired
  }

  const categories = [
    { key: 'oilPriceAPI', title: footerContent.oilPriceAPI.title, items: footerContent.oilPriceAPI.items },
    { key: 'product', title: footerContent.product.title, items: footerContent.product.items },
    { key: 'resources', title: footerContent.resources.title, items: footerContent.resources.items },
    { key: 'commodities', title: footerContent.commodities.title, items: footerContent.commodities.items },
    { key: 'legal', title: footerContent.legal.title, items: footerContent.legal.items },
  ];

  const getRoute = (categoryKey, item) => {
    const baseRoutes = {
      oilPriceAPI: {
        'Real-time oil price data and market analytics for developers and enterprises': '/blogs',
        'About Us': '/blogs',
        'Contact': '/blogs',
      },
      product: {
        'Pricing': '/blogs',
        'API Documentation': '/blogs',
        'Code Examples': '/blogs',
        'Get Started Free': '/signup',
        'Dashboard': '/blogs',
      },
      resources: {
        'Blog': '/blogs',
        'Quick Start Guide': '/blogs',
        'FAQs': '/faqs',
        'Support Center': '/contactus',
        'API Status': '/blogs',
      },
      commodities: {
        'WTI Crude Oil': '/blogs',
        'Brent Crude Oil': '/blogs',
        'Brent Futures API': '/blogs',
        'Bloomberg Alternative': '/blogs',
        'Natural Gas': '/blogs',
        'All Commodities': null, // Non-link
      },
      legal: {
        'Privacy Policy': '/legal/privacy-policy',
        'Terms of Service': '/legal/terms-of-service',
        'Security': '/legal/security',
        'Sitemap': '/legal/sitemap',
      },
    };
    return baseRoutes[categoryKey]?.[item] || '#';
  };

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white border-t border-gray-200 py-6"
      style={{ borderColor: colors.secondaryColor1 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 text-sm text-gray-600">
          {categories.map((category, index) => (
            <div key={category.key} className="mb-4 sm:mb-0">
              <h3 className="font-semibold text-gray-900 mb-2" style={{ color: colors.textPrimary }}>
                {category.title}
              </h3>
              <ul className="space-y-1">
                {category.items.map((item, idx) => (
                  <li key={idx} className="hover:text-indigo-600 transition-colors duration-200">
                    {getRoute(category.key, item) ? (
                      <Link to={getRoute(category.key, item)} className="block">
                        Link to {item}
                      </Link>
                    ) : (
                      <span>{item}</span>
                    )}
                    {index < categories.length - 1 && idx === category.items.length - 1 && <span className="mx-1 text-gray-400">•</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500">
          <p>{footerContent.copyright}</p>
          <div className="relative mt-4 sm:mt-0">
            <button
              onClick={() => setIsLanguageOpen(!isLanguageOpen)}
              className="flex items-center space-x-2 p-2 rounded-full hover:bg-indigo-100 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-300"
              aria-label="Change Language"
            >
              <Globe size={16} style={{ color: colors.textSecondary }} />
              <span className="text-sm font-medium">{currentLanguage?.flag ?? '🌐'}</span>
            </button>
            {isLanguageOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 bg-white rounded-lg shadow-xl border py-2 w-40 z-50"
                style={{ borderColor: colors.secondaryColor1 }}
              >
                <div className="px-4 py-2 text-sm font-semibold border-b" style={{ color: colors.textPrimary, borderColor: colors.secondaryColor1 }}>
                  Languages
                </div>
                {availableLanguages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`w-full px-4 py-2 text-left hover:bg-indigo-50 flex items-center space-x-2 transition-colors ${
                      currentLanguage?.code === lang.code ? 'bg-indigo-50' : ''
                    }`}
                    style={{
                      color: currentLanguage?.code === lang.code ? colors.primaryColor1 : colors.textPrimary,
                    }}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </div>
          <div className="flex items-center mt-4 sm:mt-0">
            <span className="h-3 w-3 bg-red-500 rounded-full"></span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;