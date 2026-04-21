import PlatformGrid from '@/components/PlatformGrid';

export default function PlatformsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            All Educational Platforms
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Browse and compare our complete list of educational platforms to find the perfect fit for your learning goals.
          </p>
        </div>

        <PlatformGrid />
      </div>
    </div>
  );
}
