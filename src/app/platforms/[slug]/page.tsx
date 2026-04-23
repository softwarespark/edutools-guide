import { notFound } from 'next/navigation';
import { getPlatformBySlug, platforms } from '@/data/platforms';
import Link from 'next/link';

interface PlatformPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return platforms.map((platform) => ({
    slug: platform.id,
  }));
}

export default async function PlatformPage({ params }: PlatformPageProps) {
  const { slug } = await params;
  const platform = getPlatformBySlug(slug);

  if (!platform) {
    notFound();
  }

  const formatPrice = () => {
    if (platform.pricing.type === 'free') return 'Free';
    if (platform.pricing.type === 'freemium') return 'Freemium';
    if (!platform.pricing.amount) return 'Contact for pricing';
    
    const price = platform.pricing.amount >= 100 
      ? `$${(platform.pricing.amount / 100).toFixed(2)}`
      : `$${platform.pricing.amount}`;
    
    if (platform.pricing.period === 'monthly') return `${price}/month`;
    if (platform.pricing.period === 'yearly') return `${price}/year`;
    return price;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
            <li>/</li>
            <li><Link href="/platforms" className="hover:text-blue-600">Platforms</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">{platform.name}</li>
          </ol>
        </nav>

        {/* Header */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{platform.name}</h1>
              <p className="text-gray-600 text-lg mb-6">{platform.description}</p>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className={`w-6 h-6 ${
                        star <= Math.floor(platform.rating)
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-300 fill-gray-300'
                      }`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-lg font-semibold">{platform.rating}</span>
                <span className="text-gray-500">({platform.reviewCount.toLocaleString()} reviews)</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {platform.categories.map((category: string) => (
                  <Link
                    key={category}
                    href={`/categories/${category}`}
                    className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 transition-colors capitalize"
                  >
                    {category.replace('-', ' ')}
                  </Link>
                ))}
              </div>
            </div>

            <div className="md:w-80 bg-gray-50 rounded-lg p-6">
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-gray-900">{formatPrice()}</div>
                {platform.pricing.type === 'subscription' && (
                  <p className="text-sm text-gray-500">Billed {platform.pricing.period}</p>
                )}
              </div>

              {platform.affiliateLink ? (
                <a
                  href={platform.affiliateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg text-center transition-colors mb-3"
                >
                  Visit Website
                </a>
              ) : (
                <a
                  href={platform.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg text-center transition-colors mb-3"
                >
                  Visit Website
                </a>
              )}

              {platform.freeTrial?.available && (
                <p className="text-sm text-green-600 text-center font-medium">
                  ✓ {platform.freeTrial.duration} {platform.freeTrial.durationUnit} free trial
                </p>
              )}
              
              <p className="text-xs text-gray-500 text-center mt-3">
                Affiliate links help support our site
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Features */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {platform.features.map((feature: string, index: number) => (
                  <li key={index} className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pros & Cons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-md p-8">
                <h2 className="text-2xl font-bold text-green-700 mb-6 flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Pros
                </h2>
                <ul className="space-y-3">
                  {platform.pros.map((pro: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-xl shadow-md p-8">
                <h2 className="text-2xl font-bold text-red-700 mb-6 flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Cons
                </h2>
                <ul className="space-y-3">
                  {platform.cons.map((con: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span className="text-gray-700">{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Popular Courses */}
            {platform.popularCourses && platform.popularCourses.length > 0 && (
              <div className="bg-white rounded-xl shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Courses</h2>
                <ul className="space-y-3">
                  {platform.popularCourses.map((course: string, index: number) => (
                    <li key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm">
                        {index + 1}
                      </div>
                      <span className="text-gray-700 font-medium">{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Info</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Pricing Model</span>
                  <span className="font-medium text-gray-900 capitalize">{platform.pricing.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Certificate</span>
                  <span className={`font-medium ${platform.certificateOffered ? 'text-green-600' : 'text-gray-400'}`}>
                    {platform.certificateOffered ? 'Yes' : 'No'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Free Trial</span>
                  <span className={`font-medium ${platform.freeTrial?.available ? 'text-green-600' : 'text-gray-400'}`}>
                    {platform.freeTrial?.available ? 'Available' : 'None'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Rating</span>
                  <span className="font-medium text-gray-900">{platform.rating}/5</span>
                </div>
              </div>
            </div>

            {/* Related Platforms */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Related Platforms</h3>
              <div className="space-y-3">
                {platforms
                  .filter((p) => p.id !== platform.id && p.categories.some((c: string) => platform.categories.includes(c)))
                  .slice(0, 3)
                  .map((related) => (
                    <Link
                      key={related.id}
                      href={`/platforms/${related.id}`}
                      className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="font-medium text-gray-900">{related.name}</div>
                      <div className="text-sm text-gray-500">{related.rating}/5 rating</div>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
