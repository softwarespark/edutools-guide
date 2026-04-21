import { notFound } from 'next/navigation';
import { SAMPLE_ARTICLES, CATEGORIES } from '@/types/data';
import ArticleCard from '@/components/ArticleCard';
import Sidebar from '@/components/Sidebar';

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((category) => ({
    category: category.toLowerCase().replace(/\s+/g, '-'),
  }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;
  
  const categoryName = categorySlug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const category = CATEGORIES.find(c => c === categoryName);
  
  if (!category) {
    notFound();
  }

  const articles = SAMPLE_ARTICLES.filter(article => article.category === category);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Category Header */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-500 to-red-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-4">
            <span className="text-4xl mr-4">
              {category === 'Cookies' ? '🍪' : category === 'Tutorials' ? '📚' : '🛠️'}
            </span>
            <h1 className="text-4xl font-bold">{category}</h1>
          </div>
          <p className="text-xl text-white/90 max-w-3xl">
            {category === 'Cookies' 
              ? 'Guides and tips for managing cookies on educational platforms'
              : category === 'Tutorials'
              ? 'Step-by-step guides to help you learn new skills'
              : 'Useful web tools to boost your productivity and streamline your workflow'}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Articles Grid */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                {articles.length} {articles.length === 1 ? 'Article' : 'Articles'} Found
              </h2>
            </div>

            {articles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {articles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🚧</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No Articles Yet</h3>
                <p className="text-gray-600">
                  We're working on adding more content to this category. Check back soon!
                </p>
              </div>
            )}

            {/* Pagination */}
            {articles.length > 0 && (
              <div className="mt-12 flex justify-center">
                <nav className="flex items-center space-x-2">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50" disabled>
                    Previous
                  </button>
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg">
                    1
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                    2
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                    3
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                    Next
                  </button>
                </nav>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
