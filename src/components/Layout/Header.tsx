import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Globe, LogOut } from 'lucide-react';
import { colors } from '../../data/colors/theme';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { websiteInfo } from '../../data/website/info';

// Import language files
import enHeader from './en/header.json';
import zhHeader from './zh/header.json';
import jaHeader from './ja/header.json';
import esHeader from './es/header.json';

// Language map
const languageMap = {
  en: enHeader,
  zh: zhHeader,
  ja: jaHeader,
  es: esHeader,
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [pageContent, setPageContent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { user, logout } = useAuth();
  const { currentLanguage, changeLanguage, availableLanguages } = useLanguage();
  const navigate = useNavigate();

  // Set favicon dynamically
  useEffect(() => {
    const setFavicon = () => {
      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = websiteInfo?.favicon ?? '/favicon.ico';
    };
    setFavicon();
  }, []);

  // Load language content
  useEffect(() => {
    const loadContent = () => {
      setIsLoading(true);
      try {
        const content = languageMap[currentLanguage?.code] ?? languageMap.en;
        setPageContent(content);
      } catch (err) {
        console.error(`Failed to load ${currentLanguage?.code} content:`, err);
        setPageContent(languageMap.en);
      } finally {
        setIsLoading(false);
      }
    };
    loadContent();
  }, [currentLanguage]);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const handleLanguageChange = (languageCode) => {
    changeLanguage(languageCode);
    setTimeout(() => setIsLanguageOpen(false), 200);
  };

  if (isLoading) {
    return (
      <div className="h-16 flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!pageContent) {
    return (
      <div className="h-16 flex items-center justify-center bg-white">
        <p className="text-sm font-semibold text-indigo-700">
          Content not available
        </p>
      </div>
    );
  }

  const navLinks = [
    { to: '/live-data', label: pageContent.nav.liveData },
    { to: '/developers', label: pageContent.nav.developers },
    { to: '/blog', label: pageContent.nav.blog },
    { to: '/pricing', label: pageContent.nav.pricing },
    { to: '/docs', label: pageContent.nav.docs },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="bg-white shadow-lg sticky top-0 z-50 border-b-2"
      style={{ borderColor: colors.primaryColor1 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Website Name */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <img
                src={websiteInfo?.logo ?? '/logo.png'}
                alt={pageContent.logoAlt.replace('{websiteName}', websiteInfo?.name ?? 'OilPriceAPI')}
                className="w-10 h-10 rounded-full shadow-sm object-cover"
              />
              <span
                className="text-xl font-bold tracking-tight sm:text-2xl"
                style={{ color: colors.primaryColor1 }}
              >
                {websiteInfo?.name ?? 'OilPriceAPI'}
              </span>
            </Link>
          </div>

          {/* Navigation and Actions */}
          <div className="flex items-center space-x-4 lg:space-x-6">
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-4 xl:space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm font-medium relative group transition-colors duration-200 hover:text-indigo-600"
                  style={{ color: colors.textPrimary }}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </nav>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                className="flex items-center space-x-2 p-2 rounded-full hover:bg-indigo-100 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-300"
                aria-label={pageContent.languageSelector.changeLanguageLabel}
              >
                <Globe size={20} style={{ color: colors.textSecondary }} />
                <span className="text-sm font-medium">{currentLanguage?.flag ?? '🌐'}</span>
              </button>
              {isLanguageOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 bg-white rounded-lg shadow-xl border py-2 w-48 z-50"
                  style={{ borderColor: colors.secondaryColor1 }}
                >
                  <div className="px-4 py-2 text-sm font-semibold border-b" style={{ color: colors.textPrimary, borderColor: colors.secondaryColor1 }}>
                    {pageContent.languageSelector.heading}
                  </div>
                  {availableLanguages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`w-full px-4 py-2 text-left hover:bg-indigo-50 flex items-center space-x-2 transition-colors text-sm ${
                        currentLanguage?.code === lang.code ? 'bg-indigo-50' : ''
                      }`}
                      style={{
                        color: currentLanguage?.code === lang.code
                          ? colors.primaryColor1
                          : colors.textPrimary,
                      }}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* User Actions */}
            {user?.isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <span
                  className="text-sm font-medium hidden sm:inline-block truncate max-w-[120px]"
                  style={{ color: colors.textSecondary }}
                  title={user.name}
                >
                  {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-full hover:bg-indigo-100 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  title={pageContent.nav.logout}
                  aria-label={pageContent.nav.logout}
                >
                  <LogOut size={20} style={{ color: colors.textSecondary }} />
                </button>
              </div>
            ) : (
              <div className="hidden lg:flex items-center space-x-3">
                <Link
                  to="/login"
                  className="px-3 py-1.5 rounded-md border text-sm font-medium hover:bg-indigo-50 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  style={{
                    borderColor: colors.primaryColor1,
                    color: colors.primaryColor1,
                  }}
                >
                  {pageContent.nav.login}
                </Link>
                <Link
                  to="/signup"
                  className="px-3 py-1.5 rounded-md text-white text-sm font-medium hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  style={{ backgroundColor: colors.primaryColor1 }}
                >
                  {pageContent.nav.signup}
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-indigo-100 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-300"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? (
                <X size={24} style={{ color: colors.textPrimary }} />
              ) : (
                <Menu size={24} style={{ color: colors.textPrimary }} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden border-t bg-white py-4 space-y-2"
            style={{ borderColor: colors.secondaryColor1 }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="block px-4 py-2 text-sm font-medium hover:bg-indigo-50 transition-colors"
                style={{ color: colors.textPrimary }}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {!user?.isAuthenticated && (
              <div className="flex space-x-3 px-4 pt-4">
                <Link
                  to="/login"
                  className="flex-1 px-4 py-2 rounded-md border text-sm font-medium text-center hover:bg-indigo-50 transition-colors"
                  style={{
                    borderColor: colors.primaryColor1,
                    color: colors.primaryColor1,
                  }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {pageContent.nav.login}
                </Link>
                <Link
                  to="/signup"
                  className="flex-1 px-4 py-2 rounded-md text-white text-sm font-medium text-center hover:bg-indigo-700 transition-colors"
                  style={{ backgroundColor: colors.primaryColor1 }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {pageContent.nav.signup}
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;