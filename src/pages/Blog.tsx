import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

// Define types for blog content
interface BlogContent {
  title: string;
  date: string;
  author: string;
  content: string[];
  cta: { text: string; to: string };
}

interface BlogPageContent {
  title: string;
  subtitle: string;
  blogs: BlogContent[];
  cta: string;
}

// Import language files
import enBlog from '../data/text/en/blogs.json';
import zhBlog from '../data/text/zh/blogs.json';
import jaBlog from '../data/text/ja/blogs.json';
import esBlog from '../data/text/es/blogs.json';

const languageMap: Record<string, BlogPageContent> = {
  en: enBlog,
  zh: zhBlog,
  ja: jaBlog,
  es: esBlog,
};

const Blogs: React.FC = () => {
  const [pageContent, setPageContent] = useState<BlogPageContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { currentLanguage, changeLanguage, availableLanguages } = useLanguage();
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  useEffect(() => {
    const loadContent = () => {
      setIsLoading(true);
      try {
        const content = languageMap[currentLanguage?.code ?? 'en'] ?? languageMap.en;
        console.log('Loaded content:', content); // Debug log
        setPageContent(content);
      } catch (err) {
        console.error(`Failed to load ${currentLanguage?.code} content:`, err);
        setPageContent(languageMap.en); // Fallback to English
      } finally {
        setIsLoading(false);
      }
    };
    loadContent();
  }, [currentLanguage]);

  if (isLoading) {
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

  if (!pageContent) {
    return <div className="text-center p-4 text-red-600">Failed to load blog content.</div>; // Fallback UI
  }

  return (
    <div className="min-h-screen bg-white">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-indigo-600 to-blue-800 text-white py-20 px-4"
      >
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">{pageContent.title}</h1>
          <p className="text-xl mb-8 opacity-90">{pageContent.subtitle}</p>
          <Link
            to="/submit-blog"
            className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            {pageContent.cta}
          </Link>
        </div>
      </motion.section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {pageContent.blogs.map((blog, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-white p-8 rounded-lg shadow-md mb-8 border border-gray-200"
            >
              <h2 className="text-2xl font-bold mb-2">{blog.title}</h2>
              <p className="text-sm text-gray-500 mb-4">
                {blog.date} by {blog.author}
              </p>
              {blog.content.map((paragraph, pIndex) => (
                <p key={pIndex} className="text-gray-700 mb-2">
                  {paragraph}
                </p>
              ))}
          
            </motion.article>
          ))}
        </div>
      </section>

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

export default Blogs;