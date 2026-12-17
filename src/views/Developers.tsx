import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Mail, Github } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

// Define types for developer content
interface Developer {
  name: string;
  role: string;
  description: string;
  howServes: string[];
  contact: { email: string; github: string };
  avatar: string; // Placeholder for avatar URL
}

interface DevelopersPageContent {
  hero: {
    title: string;
    subtitle: string;
  };
  team: {
    title: string;
    subtitle: string;
    members: Developer[];
  };
  cta: {
    title: string;
    text: string;
    to: string;
  };
}

// Import language files
import enDev from '../data/text/en/developers-page.json';
import zhDev from '../data/text/zh/developers-page.json';
import jaDev from '../data/text/ja/developers-page.json';
import esDev from '../data/text/es/developers-page.json';

const languageMap: Record<string, DevelopersPageContent> = {
  en: enDev,
  zh: zhDev,
  ja: jaDev,
  es: esDev,
};

const DevelopersPage: React.FC = () => {
  const [pageContent, setPageContent] = useState<DevelopersPageContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { currentLanguage, changeLanguage, availableLanguages } = useLanguage();
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  useEffect(() => {
    const loadContent = () => {
      setIsLoading(true);
      try {
        const content = languageMap[currentLanguage?.code ?? 'en'] ?? languageMap.en;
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

  if (isLoading || !pageContent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-8 h-8 border-2 border-blue-600 rounded-full border-t-transparent"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-indigo-600 to-blue-800 text-white py-20 px-4"
      >
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">{pageContent.hero.title}</h1>
          <p className="text-xl mb-8 opacity-90">{pageContent.hero.subtitle}</p>
        </div>
      </motion.section>

      {/* Team Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">{pageContent.team.title}</h2>
            <p className="text-xl opacity-80">{pageContent.team.subtitle}</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {pageContent.team.members.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={member.avatar}
                    alt={`${member.name}, ${member.role}`}
                    className="w-16 h-16 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h3 className="text-xl font-bold">{member.name}</h3>
                    <p className="text-indigo-600 font-semibold">{member.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">{member.description}</p>
                <ul className="space-y-2 mb-6">
                  {member.howServes.map((serve, sIndex) => (
                    <li key={sIndex} className="flex items-start">
                      <ChevronRight size={16} className="text-green-500 mt-1 mr-2 flex-shrink-0" />
                      <span className="text-gray-600">{serve}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex space-x-4">
                  <a href={`mailto:${member.contact.email}`} className="text-gray-500 hover:text-indigo-600">
                    <Mail size={20} />
                  </a>
                  <a href={member.contact.github} className="text-gray-500 hover:text-indigo-600">
                    <Github size={20} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold mb-4"
          >
            {pageContent.cta.title}
          </motion.h2>
          <Link
            to={pageContent.cta.to}
            className="bg-indigo-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-indigo-700 transition-colors inline-flex items-center"
          >
            {pageContent.cta.text} <ChevronRight size={20} className="ml-2" />
          </Link>
        </div>
      </section>

      {/* Language Selector - Fixed Bottom Right */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="relative">
          <button
            onClick={() => setIsLanguageOpen(!isLanguageOpen)}
            className="flex items-center space-x-2 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow border border-gray-200"
            aria-label="Change Language"
          >
            <span>🌐</span>
          </button>
          {isLanguageOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute bottom-full right-0 mb-2 bg-white rounded-lg shadow-xl border py-2 w-48"
            >
              <div className="px-4 py-2 text-sm font-semibold border-b border-gray-200">
                Languages
              </div>
              {availableLanguages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    changeLanguage(lang.code);
                    setIsLanguageOpen(false);
                  }}
                  className={`w-full px-4 py-2 text-left hover:bg-indigo-50 flex items-center space-x-2 transition-colors ${
                    currentLanguage?.code === lang.code ? 'bg-indigo-50 text-indigo-600' : ''
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span>{lang.name}</span>
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DevelopersPage;