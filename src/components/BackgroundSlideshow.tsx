import React, { useState, useEffect } from 'react';
import { hinduGodsImages } from '../data/hinduGodsImages';

export function BackgroundSlideshow() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % hinduGodsImages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-0">
      {hinduGodsImages.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentImageIndex ? 'opacity-30 dark:opacity-20' : 'opacity-0'
          }`}
        >
          <img
            src={image}
            alt={`Hindu God ${index + 1}`}
            className="w-full h-full object-cover filter brightness-110 contrast-110"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-br from-saffron-50/70 via-white/40 to-gold-50/70 dark:from-saffron-900/40 dark:via-gray-900/60 dark:to-gold-900/40" />
    </div>
  );
}