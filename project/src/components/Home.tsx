import React from 'react';
import { Users, Star, Clock, Heart, TrendingUp, Globe } from 'lucide-react';

interface HomeProps {
  setActiveSection: (section: string) => void;
}

export function Home({ setActiveSection }: HomeProps) {
  const stats = [
    { icon: Users, label: 'Total Visitors', value: '2.5M+', color: 'text-blue-600' },
    { icon: Star, label: '5-Star Ratings', value: '98.7%', color: 'text-yellow-500' },
    { icon: Clock, label: 'Years of Wisdom', value: '5000+', color: 'text-orange-600' },
    { icon: Globe, label: 'Global Followers', value: '1B+', color: 'text-green-600' }
  ];

  return (
    <div className="relative z-10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            <span className="bg-gradient-to-r from-saffron-600 via-maroon-600 to-gold-600 bg-clip-text text-transparent">
              Sanatan Dharma
            </span>
          </h1>
          <div className="text-2xl md:text-3xl font-semibold text-saffron-700 dark:text-saffron-300 mb-4">
            The World's Oldest Living Religion
          </div>
          <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            Over <span className="font-bold text-saffron-600 dark:text-saffron-400">5000 years</span> of eternal wisdom, 
            timeless values, and universal truths that continue to guide humanity towards spiritual enlightenment and inner peace.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setActiveSection('books')}
              className="bg-saffron-600 hover:bg-saffron-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Explore Sacred Books
            </button>
            <button
              onClick={() => setActiveSection('temples')}
              className="bg-white dark:bg-gray-800 text-saffron-600 dark:text-saffron-400 border-2 border-saffron-600 dark:border-saffron-400 px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Discover Temples
            </button>
          </div>
        </div>

        {/* Website Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-xl text-center border border-gold-200/50 dark:border-gold-800/50 hover:bg-white/95 dark:hover:bg-gray-800/95 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              <Icon className={`w-8 h-8 ${color} mx-auto mb-3`} />
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{value}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{label}</div>
            </div>
          ))}
        </div>

        {/* Timeless Wisdom Section */}
        <div className="bg-gradient-to-r from-saffron-50 to-gold-50 dark:from-saffron-900/20 dark:to-gold-900/20 rounded-2xl p-8 mb-16 border border-gold-200/50 dark:border-gold-800/50">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Timeless Universal Values</h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg max-w-3xl mx-auto">
              Sanatan Dharma teaches eternal principles that transcend time, culture, and geography, 
              offering guidance for righteous living and spiritual growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-saffron-100 dark:bg-saffron-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-saffron-600 dark:text-saffron-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Dharma</h3>
              <p className="text-gray-600 dark:text-gray-400">Righteous living according to cosmic and moral order</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-saffron-100 dark:bg-saffron-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-saffron-600 dark:text-saffron-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Karma</h3>
              <p className="text-gray-600 dark:text-gray-400">Law of cause and effect governing all actions</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-saffron-100 dark:bg-saffron-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-saffron-600 dark:text-saffron-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Moksha</h3>
              <p className="text-gray-600 dark:text-gray-400">Liberation from the cycle of birth and death</p>
            </div>
          </div>
        </div>

        {/* Ancient Wisdom Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-8 border border-gold-200/50 dark:border-gold-800/50 hover:bg-white/95 dark:hover:bg-gray-800/95 transition-all duration-300">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Ancient Origins</h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Sanatan Dharma emerged over 5000 years ago in the Indian subcontinent, making it the world's oldest 
              continuously practiced religion. Its roots trace back to the Indus Valley Civilization and the 
              composition of the sacred Vedas.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Unlike other religions, it has no single founder or central authority, representing an organic 
              evolution of spiritual wisdom and practices.
            </p>
          </div>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-8 border border-gold-200/50 dark:border-gold-800/50 hover:bg-white/95 dark:hover:bg-gray-800/95 transition-all duration-300">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Global Influence</h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Hindu Dharma has profoundly influenced world spirituality, giving birth to Buddhism and Jainism, 
              and spreading practices like Yoga, Meditation, and Ayurveda across the globe.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Its philosophy of tolerance, respect for all beings, and harmony with nature continues to 
              inspire millions worldwide in their spiritual journey.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-saffron-600 to-maroon-600 rounded-2xl p-8 text-white shadow-2xl">
          <h2 className="text-3xl font-bold mb-4">Begin Your Spiritual Journey</h2>
          <p className="text-xl mb-6 opacity-90 max-w-2xl mx-auto">
            Explore the profound teachings of ancient scriptures and connect with the divine through sacred temples.
          </p>
          <button
            onClick={() => setActiveSection('importance')}
            className="bg-white text-saffron-600 px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Learn About Hindu Dharma
          </button>
        </div>
      </div>
    </div>
  );
}