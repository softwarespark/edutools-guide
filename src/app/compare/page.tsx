'use client';

import { useState } from 'react';
import { platforms } from '@/data/platforms';
import Link from 'next/link';

export default function ComparePage() {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms((prev) => {
      if (prev.includes(platformId)) {
        return prev.filter((id) => id !== platformId);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, platformId];
    });
  };

  const selectedPlatformData = platforms.filter((p) => selectedPlatforms.includes(p.id));

  const formatPrice = (pricing: any) => {
    if (pricing.type === 'free') return 'Free';
    if (pricing.type === 'freemium') return 'Freemium';
    if (!pricing.amount) return 'Contact for pricing';
    
    const price = pricing.amount >= 100 
      ? `$${(pricing.amount / 100).toFixed(2)}`
      : `$${pricing.amount}`;
    
    if (pricing.period === 'monthly') return `${price}/month`;
    if (pricing.period === 'yearly') return `${price}/year`;
    return price;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Compare Platforms
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select up to 3 platforms to compare side-by-side and find the best fit for your learning needs.
          </p>
        </div>

        {/* Platform Selector */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Select Platforms to Compare</h2>
          <div className="flex flex-wrap gap-3">
            {platforms.map((platform) => (
              <button
                key={platform.id}
                onClick={() => togglePlatform(platform.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedPlatforms.includes(platform.id)
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {platform.name}
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-3">
            {selectedPlatforms.length} of 3 platforms selected
          </p>
        </div>

        {/* Comparison Table */}
        {selectedPlatformData.length > 0 && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 w-48">
                      Feature
                    </th>
                    {selectedPlatformData.map((platform) => (
                      <th key={platform.id} className="px-6 py-4 text-left min-w-64">
                        <div className="mb-2">
                          <Link
                            href={`/platforms/${platform.id}`}
                            className="text-lg font-bold text-blue-600 hover:underline"
                          >
                            {platform.name}
                          </Link>
                        </div>
                        <div className="flex items-center gap-1 mb-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <svg
                              key={star}
                              className={`w-4 h-4 ${
                                star <= Math.floor(platform.rating)
                                  ? 'text-yellow-400 fill-yellow-400'
                                  : 'text-gray-300 fill-gray-300'
                              }`}
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                          <span className="text-sm text-gray-600">{platform.rating}</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {/* Pricing */}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">Pricing</td>
                    {selectedPlatformData.map((platform) => (
                      <td key={platform.id} className="px-6 py-4 text-sm text-gray-700">
                        <span className="font-bold text-lg">{formatPrice(platform.pricing)}</span>
                      </td>
                    ))}
                  </tr>

                  {/* Certificate */}
                  <tr>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">Certificate</td>
                    {selectedPlatformData.map((platform) => (
                      <td key={platform.id} className="px-6 py-4">
                        {platform.certificateOffered ? (
                          <span className="inline-flex items-center gap-1 text-green-600 font-medium">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Yes
                          </span>
                        ) : (
                          <span className="text-gray-400">No</span>
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* Free Trial */}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">Free Trial</td>
                    {selectedPlatformData.map((platform) => (
                      <td key={platform.id} className="px-6 py-4">
                        {platform.freeTrial?.available ? (
                          <span className="text-green-600 font-medium">
                            {platform.freeTrial.duration} {platform.freeTrial.durationUnit}
                          </span>
                        ) : (
                          <span className="text-gray-400">None</span>
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* Reviews */}
                  <tr>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">Reviews</td>
                    {selectedPlatformData.map((platform) => (
                      <td key={platform.id} className="px-6 py-4 text-sm text-gray-700">
                        {platform.reviewCount.toLocaleString()} reviews
                      </td>
                    ))}
                  </tr>

                  {/* Categories */}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">Categories</td>
                    {selectedPlatformData.map((platform) => (
                      <td key={platform.id} className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {platform.categories.slice(0, 4).map((category: string) => (
                            <span
                              key={category}
                              className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full capitalize"
                            >
                              {category.replace('-', ' ')}
                            </span>
                          ))}
                          {platform.categories.length > 4 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                              +{platform.categories.length - 4} more
                            </span>
                          )}
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Features */}
                  <tr>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900 align-top">
                      Key Features
                    </td>
                    {selectedPlatformData.map((platform) => (
                      <td key={platform.id} className="px-6 py-4">
                        <ul className="space-y-1">
                          {platform.features.slice(0, 5).map((feature: string, index: number) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                              <svg className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>

                  {/* Pros */}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900 align-top">Pros</td>
                    {selectedPlatformData.map((platform) => (
                      <td key={platform.id} className="px-6 py-4">
                        <ul className="space-y-1">
                          {platform.pros.slice(0, 3).map((pro: string, index: number) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                              <svg className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {pro}
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>

                  {/* Cons */}
                  <tr>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900 align-top">Cons</td>
                    {selectedPlatformData.map((platform) => (
                      <td key={platform.id} className="px-6 py-4">
                        <ul className="space-y-1">
                          {platform.cons.slice(0, 3).map((con: string, index: number) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                              <svg className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                              {con}
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>

                  {/* CTA */}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900"></td>
                    {selectedPlatformData.map((platform) => (
                      <td key={platform.id} className="px-6 py-4">
                        {platform.affiliateLink ? (
                          <a
                            href={platform.affiliateLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg text-center transition-colors text-sm"
                          >
                            Visit Website
                          </a>
                        ) : (
                          <a
                            href={platform.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg text-center transition-colors text-sm"
                          >
                            Visit Website
                          </a>
                        )}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {selectedPlatformData.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl shadow-md">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p className="text-gray-500 text-lg">Select platforms above to start comparing</p>
          </div>
        )}
      </div>
    </div>
  );
}
