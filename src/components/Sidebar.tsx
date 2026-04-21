import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="space-y-6">
      {/* CTA Card */}
      <div className="bg-gradient-to-br from-purple-600 to-red-500 rounded-xl p-6 text-white">
        <h3 className="text-xl font-bold mb-3">Submit a Tool or Guest Post</h3>
        <p className="text-white/90 mb-4">
          Have a useful tool to share or want to contribute an article? We'd love to hear from you!
        </p>
        <Link
          href="/submit"
          className="inline-block bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Submit Now
        </Link>
      </div>

      {/* Newsletter */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3">Newsletter</h3>
        <p className="text-gray-600 mb-4">
          Get the latest articles and tools delivered to your inbox weekly.
        </p>
        <form className="space-y-3">
          <input
            type="email"
            placeholder="Your email address"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          <button
            type="submit"
            className="w-full bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>

      {/* Donation */}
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

      {/* Popular Tags */}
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
