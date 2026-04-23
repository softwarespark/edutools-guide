import Link from 'next/link';
import { SAMPLE_ARTICLES } from '@/types/data';
import ArticleCard from '@/components/ArticleCard';
import Sidebar from '@/components/Sidebar';

export default function Home() {
  const featuredArticle = SAMPLE_ARTICLES[0];
  const recentArticles = SAMPLE_ARTICLES.slice(1);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-purple-500 to-red-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Welcome to{' '}
                <span className="text-yellow-300">EduTools Guide</span>
              </h1>
              <p className="text-xl text-white mb-8 leading-relaxed">
                Your trusted resource for cookies, tutorials, and online tools. 
                Discover practical guides and resources to enhance your learning journey.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/category/cookies" className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Explore Cookies
                </Link>
                <Link href="/category/tutorials" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                  View Tutorials
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-2xl transform rotate-3"></div>
                <img src={featuredArticle.featuredImage} alt={featuredArticle.title} className="relative rounded-2xl shadow-2xl w-full h-96 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Recent Articles</h2>
              <Link href="/blog" className="text-purple-600 hover:text-purple-700 font-medium flex items-center">
                View All
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recentArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
            <div className="mt-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Browse by Category</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Link href="/category/cookies" className="group p-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl text-white hover:shadow-lg transition-shadow">
                  <div className="text-4xl mb-4">??</div>
                  <h3 className="text-xl font-bold mb-2">Cookies</h3>
                  <p className="text-white/80 text-sm">Guides for managing cookies</p>
                </Link>
                <Link href="/category/tutorials" className="group p-6 bg-gradient-to-br from-green-500 to-green-600 rounded-xl text-white hover:shadow-lg transition-shadow">
                  <div className="text-4xl mb-4">??</div>
                  <h3 className="text-xl font-bold mb-2">Tutorials</h3>
                  <p className="text-white/80 text-sm">Step-by-step learning guides</p>
                </Link>
                <Link href="/category/online-tools" className="group p-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl text-white hover:shadow-lg transition-shadow">
                  <div className="text-4xl mb-4">???</div>
                  <h3 className="text-xl font-bold mb-2">Online Tools</h3>
                  <p className="text-white/80 text-sm">Productivity tools</p>
                </Link>
              </div>
            </div>
          </div>
          <div>
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  );
}