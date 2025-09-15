import React, { useState, useMemo } from 'react';
import { MapPin, Search, Users, Star, X, Info } from 'lucide-react';
import { templesData, Temple } from '../data/templesData';

interface TemplesProps {
  searchTerm: string;
}

export function Temples({ searchTerm }: TemplesProps) {
  const [selectedTemple, setSelectedTemple] = useState<Temple | null>(null);

  const filteredTemples = useMemo(() => {
    return templesData.filter(temple =>
      temple.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      temple.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      temple.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      temple.deity.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="relative z-10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <MapPin className="w-8 h-8 text-saffron-600 dark:text-saffron-400 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Sacred Temples</h1>
          </div>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Explore the divine architecture and spiritual significance of India's most sacred temples
          </p>
        </div>

        {/* Temples Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemples.map((temple) => (
            <div
              key={temple.id}
              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl overflow-hidden border border-gold-200/50 dark:border-gold-800/50 hover:bg-white/95 dark:hover:bg-gray-800/95 transition-all duration-300 transform hover:scale-105 cursor-pointer group shadow-lg hover:shadow-2xl"
              onClick={() => setSelectedTemple(temple)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={temple.image}
                  alt={temple.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold mb-1">{temple.name}</h3>
                  <p className="text-sm opacity-90">{temple.location}</p>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center mb-3">
                  <Star className="w-5 h-5 text-saffron-500 mr-2" />
                  <span className="text-sm font-medium text-saffron-600 dark:text-saffron-400">{temple.deity}</span>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">{temple.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <Users className="w-4 h-4 mr-1 text-green-500" />
                    <span>{temple.visitCount} visits</span>
                  </div>
                  <button className="flex items-center text-saffron-600 dark:text-saffron-400 hover:text-saffron-700 dark:hover:text-saffron-300 transition-colors">
                    <Info className="w-4 h-4 mr-1" />
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTemples.length === 0 && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No temples found</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search terms
            </p>
          </div>
        )}

        {/* Temple Detail Modal */}
        {selectedTemple && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[80vh] overflow-auto mt-[80px]">
              <div className="relative">
                <img
                  src={selectedTemple.image}
                  alt={selectedTemple.name}
                  className="w-full h-80 object-cover rounded-t-2xl"
                />
                <button
                  onClick={() => setSelectedTemple(null)}
                  className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
                  <h2 className="text-3xl font-bold mb-2">{selectedTemple.name}</h2>
                  <p className="text-lg opacity-90">{selectedTemple.location}</p>
                </div>
              </div>

              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="flex items-center">
                    <Star className="w-6 h-6 text-saffron-500 mr-3" />
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Primary Deity</div>
                      <div className="font-semibold text-gray-900 dark:text-white">{selectedTemple.deity}</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-6 h-6 text-green-500 mr-3" />
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Annual Visitors</div>
                      <div className="font-semibold text-gray-900 dark:text-white">{selectedTemple.visitCount}+</div>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Significance</h3>
                  <p className="text-saffron-600 dark:text-saffron-400 font-medium">{selectedTemple.significance}</p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">About</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{selectedTemple.detailedInfo}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}