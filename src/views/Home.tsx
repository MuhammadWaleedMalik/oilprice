import React, { useMemo, Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const LazyImage = lazy(() => import('../components/LazyImage'));

// Import language files
import enHome from '../data/text/en/home.json';
import zhHome from '../data/text/zh/home.json';
import jaHome from '../data/text/ja/home.json';
import esHome from '../data/text/es/home.json';

const languageMap = {
  en: enHome,
  zh: zhHome,
  ja: jaHome,
  es: esHome,
};

interface HomeContent {
  page1?: {
    title?: string;
    subtitle?: string;
    description?: string;
    cta1?: { text?: string; to?: string };
    cta2?: { text?: string; to?: string };
  };
  page2?: {
    title?: string;
    subtitle?: string;
    features?: Array<{
      title?: string;
      subtitle?: string;
      description?: string;
      ticks?: Array<{ text?: string }>;
      cta?: { text?: string; to?: string };
    }>;
  };
  page3?: {
    title?: string;
    services?: Array<{
      title?: string;
      description?: string;
    }>;
  };
  page4?: {
    title?: string;
    oilPrices?: Array<{
      name?: string;
      price?: string;
      change?: string;
      percentage?: string;
      unit?: string;
    }>;
  };
  page5?: {
    title?: string;
    partners?: Array<{ name?: string; logo?: string }>;
  };
  page6?: {
    title?: string;
    features?: Array<{
      title?: string;
      description?: string;
    }>;
  };
  page7?: {
    title?: string;
    subtitle?: string;
    description?: string;
    plans?: Array<{
      title?: string;
      subtitle?: string;
      price?: string;
    }>;
  };
  page8?: {
    title?: string;
    description?: string;
    offerings?: Array<{
      title?: string;
      description?: string;
      cta?: { text?: string; to?: string };
    }>;
  };
  page9?: {
    title?: string;
    plans?: Array<{
      name?: string;
      price?: string;
      period?: string;
      features?: Array<{ text?: string; available?: boolean }>;
      cta?: { text?: string; to?: string };
    }>;
  };
  page10?: {
    title?: string;
    subtitle?: string;
    cta?: { text?: string; to?: string };
  };
  page11?: {
    title?: string;
    faqs?: Array<{
      question?: string;
      answer?: string;
    }>;
  };
  page12?: {
    title?: string;
    subtitle?: string;
  };
}

const Home: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const defaultContent = languageMap.en as HomeContent;
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const pageContent = useMemo<HomeContent>(() => {
    return languageMap[currentLanguage?.code as keyof typeof languageMap] || defaultContent;
  }, [currentLanguage?.code]);

  // Images array
  const images = {
    heroImage: 'https://make.wordpress.org/themes/files/2021/11/theme-json-tooltips.gif',
    serviceImages: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    ],
    partnerLogos: [
      "https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/66ff9b8f75cfe61efb29d765_army.webp",
      "https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/66ff9b8fd1c83d64ec34eab0_rock.webp",
      "https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/66ff9b8f3e1ce13089bfdac2_ag.webp",
      "https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/66ff9b8fa2a1dbe739ef7561_planet.webp",
      "https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/6751f145671d3e6d811318c7_saddleback.png",
    ],
    featureImages: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      'https://images.unsplash.com/photo-1504639725590-34d0984388bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    ]
  };

  const primaryColor = 'white';

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen overflow-x-hidden " style={{backgroundColor: '#121B2E'}}>
      {/* Page 1 - Hero Section */}
      <section className="min-h-screen flex items-center py-20 px-6 lg:px-8 bg-['#121B2E']">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="order-2 lg:order-1">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-100"
            >
              {pageContent.page1?.title}
            </motion.h1>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-2xl md:text-3xl text-gray-300 mb-6"
            >
              {pageContent.page1?.subtitle}
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-600 mb-8 leading-relaxed"
            >
              {pageContent.page1?.description}
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to={pageContent.page1?.cta1?.to || '/signup'}
                className="px-8 py-4 rounded-lg font-medium text-white transition-all hover:shadow-lg"
                style={{ backgroundColor: "darkorange" }}
              >
                {pageContent.page1?.cta1?.text}
              </Link>
              <Link
                to={pageContent.page1?.cta2?.to || '/learn-more'}
                className="px-8 py-4 rounded-lg font-medium border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-gray-700 transition-all"
              >
                {pageContent.page1?.cta2?.text}
              </Link>
            </motion.div>
          </div>

          {/* Right Side - Image */}
          <div className="order-1 lg:order-2">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="rounded-2xl overflow-hidden shadow-2xl"
            >
              <Suspense fallback={<div className="w-full h-96 bg-gray-200 animate-pulse rounded-2xl" />}>
                <LazyImage 
                  src={images.heroImage}
                  alt="Oil Price API"
                  className="w-full h-auto object-cover"
                />
              </Suspense>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Page 2 - Features Section */}
      <section className="py-20 px-6 lg:px-8 " style={{backgroundColor: '#121B2E'}}>
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-100">
            {pageContent.page2?.title}
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {pageContent.page2?.subtitle}
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {pageContent.page2?.features?.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl font-bold mb-4 text-gray-900">{feature.title}</h3>
              <h4 className="text-lg text-gray-700 mb-4">{feature.subtitle}</h4>
              <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
              
              <ul className="space-y-3 mb-6">
                {feature.ticks?.map((tick, tickIndex) => (
                  <li key={tickIndex} className="flex items-center">
                    <svg className="w-5 h-5 mr-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{tick.text}</span>
                  </li>
                ))}
              </ul>
              
              <Link
                to={feature.cta?.to || '#'}
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
              >
                {feature.cta?.text}
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Page 3 - Services Section */}
      <section className="py-20 px-6 lg:px-8 " style={{backgroundColor: '#121B2E'}}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-900">
            {pageContent.page3?.title}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pageContent.page3?.services?.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="aspect-video overflow-hidden">
                  <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse" />}>
                    <LazyImage 
                      src={images.serviceImages[index] || images.serviceImages[0]}
                      alt={service.title || ''}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Suspense>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 4 - Oil Prices Section */}
      <section className="py-20 px-6 lg:px-8 " style={{backgroundColor: '#121B2E'}}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-100">
            {pageContent.page4?.title}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pageContent.page4?.oilPrices?.map((oil, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <h3 className="text-lg font-semibold mb-2 text-gray-900">{oil.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{oil.unit}</p>
                <div className="text-2xl font-bold mb-2 text-gray-900">{oil.price}</div>
                <div className={`text-sm font-medium ${oil.change?.startsWith('-') ? 'text-red-500' : 'text-green-500'}`}>
                  {oil.change} ({oil.percentage})
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 5 - Trusted Partners */}
      <section className="py-20 px-6 lg:px-8 " style={{backgroundColor: '#121B2E'}}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-100">
            {pageContent.page5?.title}
          </h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {pageContent.page5?.partners?.map((partner, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="w-32 h-32 flex items-center justify-center bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow"
              >
                <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse rounded" />}>
                  <LazyImage 
                    src={images.partnerLogos[index] || partner.logo || ''}
                    alt={partner.name || ''}
                    className="max-h-16 object-contain"
                  />
                </Suspense>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 6 - Features Grid */}
      <section className="py-20 px-6 lg:px-8 " style={{backgroundColor: '#121B2E'}}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-100">
            {pageContent.page6?.title}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pageContent.page6?.features?.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center bg-blue-100">
                  <svg className="w-8 h-8" style={{ color: primaryColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-500">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 7 - Plans Overview */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            {pageContent.page7?.title}
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            {pageContent.page7?.subtitle}
          </p>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            {pageContent.page7?.description}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pageContent.page7?.plans?.map((plan, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <h3 className="text-2xl font-bold mb-2 text-gray-900">{plan.title}</h3>
                <p className="text-gray-600 mb-4">{plan.subtitle}</p>
                <div className="text-3xl font-bold mb-6" style={{ color: primaryColor }}>
                  {plan.price}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 8 - Offerings */}
      <section className="py-20 px-6 lg:px-8 " style={{backgroundColor: '#121B2E'}}>
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-100">
            {pageContent.page8?.title}
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {pageContent.page8?.description}
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {pageContent.page8?.offerings?.map((offering, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl font-bold mb-4 text-gray-900">{offering.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{offering.description}</p>
              <Link
                to={offering.cta?.to || '#'}
                className="inline-flex items-center px-6 py-3 rounded-lg font-medium text-white transition-all hover:shadow-lg"
                style={{ backgroundColor: primaryColor }}
              >
                {offering.cta?.text}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Page 9 - Pricing Plans */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-900">
            {pageContent.page9?.title}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pageContent.page9?.plans?.map((plan, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white p-8 rounded-xl shadow-lg border-2 hover:shadow-xl transition-all ${
                  index === 1 ? 'border-blue-500 transform scale-105' : 'border-gray-100'
                }`}
              >
                <h3 className="text-2xl font-bold mb-2 text-gray-900">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600">/{plan.period}</span>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features?.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      {feature.available ? (
                        <svg className="w-5 h-5 mr-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 mr-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                      <span className={feature.available ? 'text-gray-700' : 'text-gray-400'}>{feature.text}</span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  to={plan.cta?.to || '#'}
                  className={`w-full py-3 rounded-lg font-medium text-center transition-all ${
                    index === 1 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {plan.cta?.text}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 10 - CTA Section */}
      <section className="py-20 px-6 lg:px-8" style={{backgroundColor: '#121B2E'}}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold mb-6 text-white"
          >
            {pageContent.page10?.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-blue-100 mb-8"
          >
            {pageContent.page10?.subtitle}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to={pageContent.page10?.cta?.to || '/signup'}
              className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl"
            >
              {pageContent.page10?.cta?.text}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Page 11 - FAQs */}
      <section className="py-20 px-6 lg:px-8" style={{backgroundColor: '#121B2E'}}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-7xl font-bold mb-12 text-center text-gray-100">
            {pageContent.page11?.title}
          </h2>
          
          <div className="space-y-4">
            {pageContent.page11?.faqs?.map((faq, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors flex justify-between items-center"
                >
                  <span className="text-lg font-medium text-gray-900">{faq.question}</span>
                  <svg 
                    className={`w-5 h-5 text-gray-500 transition-transform ${openFaqIndex === index ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {openFaqIndex === index && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="px-6 py-4 bg-gray-50 border-t border-gray-200"
                  >
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 12 - Contact Form */}
      <section className="py-20 px-6 lg:px-8 " style={{backgroundColor: '#121B2E'}}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div>
            <h2 className="text-3xl md:text-7xl font-bold mb-6 text-gray-100">
              {pageContent.page12?.title}
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {pageContent.page12?.subtitle}
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <svg className="w-6 h-6 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-gray-700">oilprico@info.com</span>
              </div>
              <div className="flex items-center">
                <svg className="w-6 h-6 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-gray-700">+1 (555) 123-4567</span>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Enter your full name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Enter your email"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Tell us about your requirements..."
                />
              </div>
              
              <button
                type="submit"
                className="w-full py-3 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              >
                Get Started
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;