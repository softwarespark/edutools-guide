'use client';

import Link from 'next/link';

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 via-green-500 to-teal-500 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-4">❤️</div>
          <h1 className="text-4xl font-bold mb-4">Support EduTools Guide</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Help us keep this resource free and ad-free for everyone. Your support enables us to create more quality content and tools.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Why Donate Section */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Donate?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">🆓</div>
              <h3 className="font-bold text-gray-900 mb-2">Free Content</h3>
              <p className="text-gray-600 text-sm">
                All our resources remain completely free for everyone
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🚫</div>
              <h3 className="font-bold text-gray-900 mb-2">No Ads</h3>
              <p className="text-gray-600 text-sm">
                We keep the website ad-free for a better user experience
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">📝</div>
              <h3 className="font-bold text-gray-900 mb-2">Quality Content</h3>
              <p className="text-gray-600 text-sm">
                Your support helps us create more tutorials and tools
              </p>
            </div>
          </div>
        </div>

        {/* Donation Details */}
        <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl shadow-lg p-8 mb-8 border-2 border-green-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Donation Details
          </h2>
          
          <div className="bg-white rounded-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Payment Method</p>
                <p className="text-2xl font-bold text-green-600">GCash</p>
              </div>
              <div className="text-5xl">📱</div>
            </div>
            
            <div className="border-t border-gray-200 pt-4">
              <p className="text-sm text-gray-600 mb-2">GCash Number</p>
              <div className="flex items-center gap-3">
                <p className="text-3xl font-bold text-gray-900 tracking-wide">
                  0994 161 0852
                </p>
                <button
                  onClick={() => navigator.clipboard.writeText('09941610852')}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy
                </button>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-bold text-blue-900 mb-3">How to Donate:</h3>
            <ol className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
                <span>Open your GCash app on your mobile device</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
                <span>Tap "Send Money" or "Transfer"</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
                <span>Enter the number: <strong className="text-green-600">0994 161 0852</strong></span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
                <span>Enter the amount you wish to donate</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">5</span>
                <span>Optional: Add a message like "Support for EduTools Guide"</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">6</span>
                <span>Confirm the transaction</span>
              </li>
            </ol>
          </div>
        </div>

        {/* Thank You Message */}
        <div className="bg-white rounded-xl shadow-md p-8 text-center">
          <div className="text-5xl mb-4">🙏</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Thank You for Your Support!
          </h2>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Every donation, no matter how small, helps us continue providing free educational resources to learners worldwide. We truly appreciate your generosity!
          </p>
          <Link
            href="/"
            className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            Back to Home
          </Link>
        </div>

        {/* Alternative Support */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">Can't donate right now?</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/submit"
              className="text-green-600 hover:text-green-700 font-medium"
            >
              Submit a Tool →
            </Link>
            <span className="text-gray-400">•</span>
            <Link
              href="/blog"
              className="text-green-600 hover:text-green-700 font-medium"
            >
              Share Our Articles →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
