import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, ChevronRight, Heart, RefreshCw } from 'lucide-react';
import { colors } from '../data/colors/theme';
import { useLanguage } from '../contexts/LanguageContext';

// Define types for the JSON structure
interface LivePageContent {
  hero: {
    title: string;
    subtitle: string;
    cta1: { text: string; to: string };
    cta2: { text: string; to: string };
    apiUrl: string;
  };
  apiExample: {
    title: string;
    curlRequest: string;
    jsonResponse: {
      status: string;
      data: {
        price: number;
        formatted: string;
        currency: string;
        unit: string;
        timestamp: string;
        code: string;
        name: string;
        source: string;
      };
    };
    livePrice: { value: string; unit: string };
  };
  professionalPath: {
    title: string;
    subtitle: string;
    cards: Array<{
      title: string;
      subtitle: string;
      description: string;
      features: string[];
      cta: { text: string; to: string };
    }>;
  };
  features: Array<{ title: string; description: string }>;
  liveCommodities: {
    title: string;
    updated: string;
    items: Array<{
      name: string;
      unit: string;
      price: string;
      change: string | number;
      percentage: string;
    }>;
    footerNote: string;
  };
  trusted: {
    title: string;
    subtitle: string;
    clients: string[];
  };
  performance: {
    title: string;
    subtitle: string;
    metrics: Array<{ label: string; value: string }>;
  };
  riskFree: {
    title: string;
    subtitle: string;
    features: Array<{ title: string; description: string }>;
  };
  exploreData: {
    title: string;
    subtitle: string;
    cta: string;
    drilling: {
      title: string;
      description: string;
      cta: string;
      metrics: Array<{
        title: string;
        value: string;
        subtitle: string;
        updated: string;
      }>;
    };
  };
  pricing: {
    title: string;
    subtitle: string;
    cta: string;
    plans: Array<{
      title: string;
      price: string;
      features: string[];
      cta: string;
      highlight?: string;
    }>;
  };
  documentation: {
    title: string;
    subtitle: string;
    cta: string;
    quickStart: { title: string; authentication: string };
    codeExample: { title: string; code: string };
    exampleResponse: { title: string; json: { status: string; data: { price: number; formatted: string; currency: string; code: string; type: string; created_at: string } } };
    ctaSection: { title: string; subtitle: string };
  };
  faq: {
    title: string;
    subtitle: string;
    cta: string;
    items: Array<{ question: string; answer: string }>;
  };
  social: {
    title: string;
    subtitle: string;
    cta: string;
    posts: Array<{
      username: string;
      time: string;
      content: string;
      likes: number;
      retweets: number;
    }>;
    connect: {
      title: string;
      subtitle: string;
      cta: string;
      follow: string;
    };
  };
}

// Import language files
import enLive from '../data/text/en/live-page.json';
import zhLive from '../data/text/zh/live-page.json';
import jaLive from '../data/text/ja/live-page.json';
import esLive from '../data/text/es/live-page.json';

// Language map
const languageMap: Record<string, LivePageContent> = {
  en: enLive,
  zh: zhLive,
  ja: jaLive,
  es: esLive,
};

const LivePage: React.FC = () => {
  const [pageContent, setPageContent] = useState<LivePageContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { currentLanguage, changeLanguage, availableLanguages } = useLanguage();
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [liveCommodities, setLiveCommodities] = useState<
    Array<{
      name: string;
      unit: string;
      price: string;
      change: number;
      percentage: string;
    }>
  >([]);
  const [updateTime, setUpdateTime] = useState('Updated 4 minutes ago');
  const [isUpdating, setIsUpdating] = useState(false);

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

  // Simulate live random data updates every 30 seconds
  useEffect(() => {
    if (pageContent) {
      const initialCommodities = pageContent.liveCommodities.items.map(item => ({
        ...item,
        change: Math.random() * 2 - 1, // Random change between -1 and 1
        percentage: ((Math.random() * 2 - 1) / 100).toFixed(2) + '%'
      }));
      setLiveCommodities(initialCommodities);

      const interval = setInterval(() => {
        setIsUpdating(true);
        setTimeout(() => {
          setLiveCommodities(prev =>
            prev.map(item => ({
              ...item,
              price: `$${ (parseFloat(item.price.replace('$', '')) + (Math.random() * 2 - 1)).toFixed(2) }`,
              change: Math.random() * 2 - 1,
              percentage: ((Math.random() * 2 - 1) / 100).toFixed(2) + '%'
            }))
          );
          setUpdateTime(`Updated ${Math.floor(Math.random() * 5) + 1} minutes ago`);
          setIsUpdating(false);
        }, 1000);
      }, 30000); // Update every 30 seconds

      return () => clearInterval(interval);
    }
  }, [pageContent]);

  const handleLanguageChange = (languageCode: string) => {
    changeLanguage(languageCode);
    setTimeout(() => setIsLanguageOpen(false), 200);
  };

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
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">{pageContent.hero.title}</h1>
          <p className="text-xl mb-8 opacity-90">{pageContent.hero.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Link
              to={pageContent.hero.cta1.to}
              className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              {pageContent.hero.cta1.text}
            </Link>
            <Link
              to={pageContent.hero.cta2.to}
              className="border border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-indigo-600 transition-colors"
            >
              {pageContent.hero.cta2.text}
            </Link>
          </div>
          <p className="text-lg opacity-80">{pageContent.hero.apiUrl}</p>
        </div>
      </motion.section>

      {/* API Example */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="py-16 px-4 bg-gray-50"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">{pageContent.apiExample.title}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold mb-4">cURL Request:</h3>
              <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto font-mono">{pageContent.apiExample.curlRequest}</pre>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold mb-4">JSON Response:</h3>
              <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto font-mono">{JSON.stringify(pageContent.apiExample.jsonResponse, null, 2)}</pre>
            </div>
          </div>
          <div className="text-center mt-8 p-6 bg-indigo-50 rounded-lg">
            <p className="text-4xl font-bold text-indigo-600 mb-2">{pageContent.apiExample.livePrice.value}</p>
            <p className="text-gray-600">{pageContent.apiExample.livePrice.unit}</p>
          </div>
        </div>
      </motion.section>

      {/* Professional Path */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-center mb-4"
          >
            {pageContent.professionalPath.title}
          </motion.h2>
          <p className="text-xl text-center mb-12 opacity-80">{pageContent.professionalPath.subtitle}</p>
          <div className="grid md:grid-cols-2 gap-8">
            {pageContent.professionalPath.cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-white p-8 rounded-lg shadow-lg border border-gray-200 hover:shadow-xl transition-shadow"
              >
                <h3 className="text-2xl font-bold mb-2">{card.title}</h3>
                <p className="text-gray-600 mb-4">{card.subtitle}</p>
                <p className="mb-6">{card.description}</p>
                <ul className="space-y-2 mb-6">
                  {card.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center">
                      <ChevronRight size={16} className="text-green-500 mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={card.cta.to}
                  className="text-indigo-600 font-semibold hover:underline flex items-center"
                >
                  {card.cta.text} <ChevronRight size={16} className="ml-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
          {pageContent.features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="text-center p-6"
            >
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Live Commodities */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl font-bold mb-2">{pageContent.liveCommodities.title}</h2>
            <p className="text-gray-500">{updateTime}</p>
            {isUpdating && <RefreshCw size={20} className="animate-spin mx-auto mt-2 text-indigo-600" />}
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {liveCommodities.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <h3 className="font-semibold mb-2">{item.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{item.unit}</p>
                <p className="text-2xl font-bold text-indigo-600 mb-2">{item.price}</p>
                <p className={`text-sm ${parseFloat(item.change.toString()) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {parseFloat(item.change.toString()) >= 0 ? '+' : ''}{item.change} ({item.percentage})
                </p>
              </motion.div>
            ))}
          </div>
          <p className="text-center mt-8 text-gray-500 text-sm">{pageContent.liveCommodities.footerNote}</p>
        </div>
      </section>

      {/* Trusted */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-3xl font-bold mb-4">
            {pageContent.trusted.title}
          </motion.h2>
          <p className="text-xl mb-12 opacity-80">{pageContent.trusted.subtitle}</p>
          <div className="grid grid-cols-5 gap-6">
            {pageContent.trusted.clients.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="p-4 bg-white rounded-lg shadow-md"
              >
                <p className="font-mono text-sm">{client}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-3xl font-bold mb-4">
            {pageContent.performance.title}
          </motion.h2>
          <p className="text-xl mb-12 opacity-80">{pageContent.performance.subtitle}</p>
          <div className="grid md:grid-cols-3 gap-8">
            {pageContent.performance.metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="p-6 bg-indigo-50 rounded-lg"
              >
                <p className="text-4xl font-bold text-indigo-600 mb-2">{metric.label}</p>
                <p className="text-gray-600">{metric.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Free */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{pageContent.riskFree.title}</h2>
            <p className="text-xl opacity-80">{pageContent.riskFree.subtitle}</p>
          </motion.div>
          <div className="grid md:grid-cols-4 gap-6">
            {pageContent.riskFree.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="text-center p-6 bg-white rounded-lg shadow-md"
              >
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Data */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{pageContent.exploreData.title}</h2>
            <p className="text-xl mb-8 opacity-80">{pageContent.exploreData.subtitle}</p>
            <Link to="/commodities" className="text-indigo-600 font-semibold hover:underline">
              {pageContent.exploreData.cta} <ChevronRight size={16} className="inline" />
            </Link>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {pageContent.exploreData.drilling.metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="bg-indigo-50 p-6 rounded-lg text-center"
              >
                <h3 className="text-2xl font-bold mb-2">{metric.title}</h3>
                <p className="text-4xl font-bold text-indigo-600 mb-2">{metric.value}</p>
                <p className="text-gray-600 mb-2">{metric.subtitle}</p>
                <p className="text-sm text-gray-500">{metric.updated}</p>
              </motion.div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-indigo-600 to-blue-800 text-white p-8 rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-4">{pageContent.exploreData.drilling.title}</h3>
            <p className="mb-6 opacity-90">{pageContent.exploreData.drilling.description}</p>
            <Link
              to="/drilling-data"
              className="bg-white text-indigo-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors inline-block"
            >
              {pageContent.exploreData.drilling.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{pageContent.pricing.title}</h2>
            <p className="text-xl mb-6 opacity-80">{pageContent.pricing.subtitle}</p>
            <Link to="/faq" className="text-indigo-600 font-semibold hover:underline">
              {pageContent.pricing.cta}
            </Link>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {pageContent.pricing.plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className={`bg-white p-8 rounded-lg shadow-lg border ${plan.highlight ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-gray-200'}`}
              >
                {plan.highlight && <div className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-semibold mb-4 inline-block">{plan.highlight}</div>}
                <h3 className="text-2xl font-bold mb-4">{plan.title}</h3>
                <p className="text-3xl font-bold text-indigo-600 mb-6">{plan.price}</p>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center">
                      <ChevronRight size={16} className="text-green-500 mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/signup"
                  className="w-full block text-center bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Documentation */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-3xl font-bold text-center mb-8">
            {pageContent.documentation.title}
          </motion.h2>
          <p className="text-xl text-center mb-12 opacity-80">{pageContent.documentation.subtitle}</p>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold mb-4">{pageContent.documentation.quickStart.title}</h3>
              <pre className="bg-gray-100 p-4 rounded text-sm font-mono">{pageContent.documentation.quickStart.authentication}</pre>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold mb-4">{pageContent.documentation.codeExample.title}</h3>
              <pre className="bg-gray-100 p-4 rounded text-sm font-mono">{pageContent.documentation.codeExample.code}</pre>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold mb-4">{pageContent.documentation.exampleResponse.title}</h3>
              <pre className="bg-gray-100 p-4 rounded text-sm font-mono overflow-auto">{JSON.stringify(pageContent.documentation.exampleResponse.json, null, 2)}</pre>
            </motion.div>
          </div>
          <div className="text-center">
            <Link
              to="/docs"
              className="bg-indigo-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-indigo-700 transition-colors mr-4"
            >
              {pageContent.documentation.cta}
            </Link>
            <div className="inline-block mt-6 p-6 bg-indigo-50 rounded-lg">
              <h3 className="text-xl font-bold mb-4">{pageContent.documentation.ctaSection.title}</h3>
              <p className="mb-4">{pageContent.documentation.ctaSection.subtitle}</p>
              <Link
                to="/signup"
                className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Sign Up Free
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{pageContent.faq.title}</h2>
            <p className="text-xl mb-8 opacity-80">{pageContent.faq.subtitle}</p>
            <Link to="/docs" className="text-indigo-600 font-semibold hover:underline">
              {pageContent.faq.cta}
            </Link>
          </motion.div>
          <div className="space-y-6">
            {pageContent.faq.items.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, height: 0 }}
                whileInView={{ opacity: 1, height: 'auto' }}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <h3 className="font-semibold mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{pageContent.social.title}</h2>
            <p className="text-xl mb-6 opacity-80">{pageContent.social.subtitle}</p>
            <Link to="/blog" className="text-indigo-600 font-semibold hover:underline">
              {pageContent.social.cta}
            </Link>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {pageContent.social.posts.map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="bg-gray-50 p-6 rounded-lg border"
              >
                <div className="flex items-center mb-4">
                  <span className="font-bold text-indigo-600">@{post.username}</span>
                  <span className="ml-auto text-sm text-gray-500">{post.time}</span>
                </div>
                <p className="mb-4">{post.content}</p>
                <div className="flex items-center text-sm text-gray-500">
                  <Heart size={14} className="mr-2" /> {post.likes} ♥ {post.retweets} 🔄
                </div>
              </motion.div>
            ))}
          </div>
          <div className="bg-indigo-600 text-white p-8 rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-4">{pageContent.social.connect.title}</h3>
            <p className="mb-4 opacity-90">{pageContent.social.connect.subtitle}</p>
            <p className="text-lg mb-6">{pageContent.social.connect.cta}</p>
            <p className="font-bold">{pageContent.social.connect.follow}</p>
          </div>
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
            <Globe size={20} className="text-gray-600" />
            <span>{currentLanguage?.flag ?? '🌐'}</span>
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
                  onClick={() => handleLanguageChange(lang.code)}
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

export default LivePage;