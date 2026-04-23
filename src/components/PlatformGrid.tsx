'use client';

import { useState } from 'react';
import PlatformCard from './PlatformCard';
import { platforms } from '@/data/platforms';

export default function PlatformGrid() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPlatforms = platforms.filter(platform =>
    platform.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    platform.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search platforms..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlatforms.map((platform) => (
          <PlatformCard
            key={platform.slug}
            name={platform.name}
            slug={platform.slug}
            description={platform.description}
            image={platform.image}
          />
        ))}
      </div>
    </div>
  );
}
