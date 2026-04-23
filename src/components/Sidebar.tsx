'use client';

import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3">Support Us</h3>
        <p className="text-gray-600 mb-4">
          Help us keep this resource free and ad-free for everyone.
        </p>
        <Link
          href="/donate"
          className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors"
        >
          Donate ❤️
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3">Popular Tags</h3>
        <div className="flex flex-wrap gap-2">
          {['cookies', 'tutorial', 'productivity', 'free-resources', 'study-tips', 'online-learning'].map((tag) => (
            <Link
              key={tag}
              href={`/tag/${tag}`}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-purple-100 hover:text-purple-600 transition-colors"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
