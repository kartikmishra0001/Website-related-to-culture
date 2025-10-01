import React from 'react';
import { Clock, Heart, Scroll, Mountain, Users, Star, Globe, Book } from 'lucide-react';

export function Importance() {
  const timelineEvents = [
    {
      period: '3000+ BCE',
      title: 'Indus Valley Civilization',
      description: 'Early forms of worship and spiritual practices emerge. Archaeological evidence shows sophisticated urban planning and possible proto-Hindu religious symbols.',
      icon: Mountain
    },
    {
      period: '1500-500 BCE',
      title: 'Vedic Period',
      description: 'Composition of the four Vedas - Rigveda, Samaveda, Yajurveda, and Atharvaveda. Foundation of Hindu philosophy and ritual practices established.',
      icon: Scroll
    },
    {
      period: '800-200 BCE',
      title: 'Upanishads Era',
      description: 'Philosophical texts exploring the nature of reality, consciousness, and the Divine. Development of concepts like Brahman, Atman, and liberation.',
      icon: Star
    },
    {
      period: '400 BCE - 400 CE',
      title: 'Great Epics',
      description: 'Composition of the Mahabharata (including Bhagavad Gita) and Ramayana. These epics become central to Hindu culture and moral teachings.',
      icon: Heart
    },
    {
      period: '300-1200 CE',
      title: 'Puranic Period',
      description: 'Composition of 18 major Puranas containing stories of gods, creation myths, and genealogies. Temple culture flourishes across India.',
      icon: Book
    },
    {
      period: 'Present Day',
      title: 'Living Tradition',
      description: 'Over 1 billion followers practicing various forms of Hindu Dharma worldwide. Continued relevance in modern spirituality and philosophy.',
      icon: Users
    }
  ];

  const coreTeachings = [
    {
      title: 'Dharma',
      description: 'Righteous living according to cosmic and moral order. The foundation of ethical conduct and social harmony.',
      icon: '⚖️',
      details: 'Dharma encompasses duty, righteousness, and the natural order that sustains the universe.'
    },
    {
      title: 'Karma',
      description: 'Law of cause and effect governing all actions. Every action has consequences that shape our destiny.',
      icon: '🔄',
      details: 'The principle that our actions, thoughts, and intentions create our future experiences.'
    },
    {
      title: 'Moksha',
      description: 'Liberation from the cycle of birth and death. The ultimate goal of spiritual evolution.',
      icon: '🕊️',
      details: 'The state of eternal bliss achieved through self-realization and union with the Divine.'
    },
    {
      title: 'Ahimsa',
      description: 'Non-violence in thought, word, and deed. Respect and compassion for all living beings.',
      icon: '🤝',
      details: 'The practice of non-harm that extends to all aspects of life and relationships.'
    }
  ];

  const sacredTexts = [
    {
      title: 'Vedas',
      description: 'Ancient knowledge scriptures containing hymns, rituals, and philosophical insights.',
      details: 'The oldest scriptures of Hinduism, consisting of four collections: Rigveda, Samaveda, Yajurveda, and Atharvaveda.',
      icon: '📜'
    },
    {
      title: 'Upanishads',
      description: 'Philosophical teachings exploring the ultimate reality and nature of consciousness.',
      details: 'Over 200 texts that form the philosophical foundation of Hindu thought, focusing on the relationship between individual soul and universal consciousness.',
      icon: '🧘'
    },
    {
      title: 'Puranas',
      description: 'Stories of gods and creation, preserving ancient wisdom through narratives.',
      details: '18 major Puranas containing cosmology, genealogies of gods and heroes, and moral teachings through engaging stories.',
      icon: '📚'
    },
    {
      title: 'Bhagavad Gita',
      description: 'A spiritual guide containing Krishna\'s teachings on duty, devotion, and wisdom.',
      details: 'Part of the Mahabharata, this 700-verse dialogue between Prince Arjuna and Lord Krishna addresses fundamental questions of life and spirituality.',
      icon: '💎'
    }
  ];

  const globalInfluence = [
    {
      title: 'Buddhism',
      description: 'Founded by Buddha, incorporating Hindu concepts of karma, dharma, and liberation.',
      icon: '☸️'
    },
    {
      title: 'Jainism',
      description: 'Emphasizes non-violence and spiritual purification, sharing roots with Hindu philosophy.',
      icon: '🕉️'
    },
    {
      title: 'Yoga',
      description: 'Physical, mental, and spiritual practices now practiced worldwide for health and enlightenment.',
      icon: '🧘‍♀️'
    },
    {
      title: 'Ayurveda',
      description: 'Traditional medicine system focusing on holistic health and natural healing.',
      icon: '🌿'
    }
  ];

  return (
    <div className="relative z-10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Clock className="w-8 h-8 text-saffron-600 dark:text-saffron-400 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Importance of Hindu Dharma</h1>
          </div>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Discover the profound significance of Sanatan Dharma - over 5000 years of spiritual wisdom 
            that continues to guide humanity towards truth, righteousness, and liberation.
          </p>
        </div>

        {/* Age and Significance */}
        <div className="bg-gradient-to-r from-saffron-50 to-gold-50 dark:from-saffron-900/20 dark:to-gold-900/20 rounded-2xl p-8 mb-16 border border-gold-200/50 dark:border-gold-800/50">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">The Eternal Religion</h2>
            <div className="text-6xl font-bold text-saffron-600 dark:text-saffron-400 mb-2">5000+</div>
            <div className="text-xl text-gray-700 dark:text-gray-300 mb-4">Years of Continuous Practice</div>
            <p className="text-gray-700 dark:text-gray-300 text-lg max-w-3xl mx-auto">
              Sanatan Dharma stands as the world's oldest living religion, representing an unbroken chain 
              of spiritual wisdom that has guided countless generations toward enlightenment and inner peace.
            </p>
          </div>
        </div>

        {/* Historical Timeline */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Historical Evolution</h2>
          <div className="space-y-8">
            {timelineEvents.map((event, index) => (
              <div key={index} className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-saffron-100 dark:bg-saffron-900 rounded-full flex items-center justify-center border-4 border-saffron-200 dark:border-saffron-800">
                    <event.icon className="w-8 h-8 text-saffron-600 dark:text-saffron-400" />
                  </div>
                </div>
                <div className="flex-1 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gold-200/50 dark:border-gold-800/50">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{event.title}</h3>
                    <span className="text-saffron-600 dark:text-saffron-400 font-medium">{event.period}</span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Principles */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Core Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {coreTeachings.map((teaching, index) => (
              <div key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gold-200/50 dark:border-gold-800/50 hover:bg-white/95 dark:hover:bg-gray-800/95 transition-all duration-300">
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-4">{teaching.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{teaching.title}</h3>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-3">{teaching.description}</p>
                <p className="text-sm text-saffron-600 dark:text-saffron-400">{teaching.details}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sacred Texts */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Sacred Literature</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sacredTexts.map((text, index) => (
              <div key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gold-200/50 dark:border-gold-800/50 hover:bg-white/95 dark:hover:bg-gray-800/95 transition-all duration-300">
                <div className="flex items-center mb-3">
                  <div className="text-2xl mr-3">{text.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{text.title}</h3>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-3">{text.description}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{text.details}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Philosophy and Global Relevance */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Philosophy & Global Relevance</h2>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-8 border border-gold-200/50 dark:border-gold-800/50 mb-8">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Universal Teachings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Tolerance & Acceptance</h4>
                <p className="text-gray-700 dark:text-gray-300 text-sm">Recognition of multiple paths to the Divine and respect for diverse spiritual expressions.</p>
              </div>
              <div>
                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Environmental Harmony</h4>
                <p className="text-gray-700 dark:text-gray-300 text-sm">Deep reverence for nature and understanding of humanity's interconnectedness with all life.</p>
              </div>
              <div>
                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Meditation & Yoga</h4>
                <p className="text-gray-700 dark:text-gray-300 text-sm">Practices for physical, mental, and spiritual well-being now embraced worldwide.</p>
              </div>
              <div>
                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Self-Realization</h4>
                <p className="text-gray-700 dark:text-gray-300 text-sm">The ultimate goal of recognizing one's true nature and achieving liberation from suffering.</p>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">Global Influence</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {globalInfluence.map((influence, index) => (
              <div key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center border border-gold-200/50 dark:border-gold-800/50 hover:bg-white/95 dark:hover:bg-gray-800/95 transition-all duration-300">
                <div className="text-4xl mb-4">{influence.icon}</div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{influence.title}</h4>
                <p className="text-sm text-gray-700 dark:text-gray-300">{influence.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Conclusion */}
        <div className="text-center bg-gradient-to-r from-saffron-50 to-gold-50 dark:from-saffron-900/20 dark:to-gold-900/20 rounded-2xl p-8 border border-gold-200/50 dark:border-gold-800/50">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Eternal Relevance</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6 max-w-3xl mx-auto leading-relaxed">
            Hindu Dharma continues to offer profound insights for modern life through its emphasis on spiritual growth, 
            ethical living, environmental harmony, and the recognition of the Divine in all beings. Its teachings on 
            meditation, yoga, and self-realization have found universal acceptance across cultures.
          </p>
          <div className="text-saffron-600 dark:text-saffron-400 text-2xl font-bold mb-2">
            "Vasudhaiva Kutumbakam"
          </div>
          <div className="text-gray-600 dark:text-gray-400 text-lg">
            The World is One Family
          </div>
        </div>
      </div>
    </div>
  );
}