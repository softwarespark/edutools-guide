import Link from 'next/link';

interface PlatformCardProps {
  id?: string | number;
  name: string;
  slug?: string;
  description: string;
  image?: string;
  rating?: number;
  reviewCount?: number;
  pricing?: string;
  categories?: string[];
  certificateOffered?: boolean;
}

export default function PlatformCard({ name, slug, description, image, rating, reviewCount, pricing, categories, certificateOffered }: PlatformCardProps) {
  return (
    <Link
      href={slug ? `/platforms/${slug}` : '#'}
      className="block bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden"
    >
      {image && (
        <img
          src={image}
          alt={name}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{name}</h3>
        <p className="text-gray-600">{description}</p>
        {rating && (
          <div className="mt-3 flex items-center">
            <span className="text-yellow-500">★</span>
            <span className="ml-1 text-sm text-gray-600">{rating} ({reviewCount} reviews)</span>
          </div>
        )}
      </div>
    </Link>
  );
}
