export type Category = 'Cookies' | 'Tutorials' | 'Online Tools';

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  platformCount: number;
}

export interface Platform {
  id: string;
  name: string;
  description: string;
  logo?: string;
  website: string;
  affiliateLink?: string;
  rating: number;
  reviewCount: number;
  pricing: {
    type: 'free' | 'freemium' | 'paid' | 'subscription' | 'one-time';
    amount?: number;
    currency?: string;
    period?: 'monthly' | 'yearly' | 'one-time';
  };
  categories: string[];
  features: string[];
  pros: string[];
  cons: string[];
  popularCourses?: string[];
  certificateOffered?: boolean;
  image?: string;
  slug?: string;
  freeTrial?: {
    available: boolean;
    duration?: number;
    durationUnit?: 'days' | 'weeks' | 'months';
  };
}

export interface Article {
  slug: string;
  title: string;
  category: Category;
  publishDate: string;
  excerpt: string;
  featuredImage: string;
  content: string;
  author?: string;
  tags?: string[];
}

export const CATEGORIES: Category[] = ['Cookies', 'Tutorials', 'Online Tools'];

export const SAMPLE_ARTICLES: Article[] = [
  {
    slug: 'premium-cookie-guide-2026',
    title: 'Complete Guide to Educational Platform Cookies 2026',
    category: 'Cookies',
    publishDate: '2026-04-20',
    excerpt: 'Learn how to manage and use cookies from popular educational platforms effectively and legally.',
    featuredImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
    content: `# Complete Guide to Educational Platform Cookies 2026

## Introduction
Cookies play an important role in how educational platforms manage user sessions and preferences...

## Understanding Cookie Types
### Session Cookies
Session cookies are temporary...

### Persistent Cookies
Persistent cookies remain on your device...

## Best Practices
1. Clear cookies regularly
2. Use private browsing when needed
3. Understand privacy policies
`,
    author: 'EduTools Team',
    tags: ['cookies', 'privacy', 'guide']
  },
  {
    slug: 'online-learning-tutorial-beginners',
    title: 'Online Learning for Beginners: Complete Tutorial',
    category: 'Tutorials',
    publishDate: '2026-04-18',
    excerpt: 'Start your online learning journey with this comprehensive beginner-friendly tutorial.',
    featuredImage: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800',
    content: `# Online Learning for Beginners

## Getting Started
Online learning has revolutionized education...

## Choosing the Right Platform
Consider these factors:
- Course quality
- Instructor credentials
- Price and value

## Tips for Success
1. Set a schedule
2. Create a dedicated study space
3. Stay motivated
`,
    author: 'Sarah Johnson',
    tags: ['tutorial', 'beginners', 'online-learning']
  },
  {
    slug: 'top-10-productivity-tools-2026',
    title: 'Top 10 Online Productivity Tools for 2026',
    category: 'Online Tools',
    publishDate: '2026-04-15',
    excerpt: 'Discover the best online tools to boost your productivity and streamline your workflow.',
    featuredImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    content: `# Top 10 Online Productivity Tools for 2026

## 1. Task Management Tools
Organize your projects efficiently...

## 2. Time Tracking
Monitor how you spend your time...

## 3. Note-Taking Apps
Capture ideas on the go...
`,
    author: 'Mike Chen',
    tags: ['tools', 'productivity', '2026']
  },
  {
    slug: 'cookie-management-browsers',
    title: 'How to Manage Cookies in Chrome and Firefox',
    category: 'Cookies',
    publishDate: '2026-04-12',
    excerpt: 'Step-by-step guide to managing browser cookies for better privacy and performance.',
    featuredImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800',
    content: `# How to Manage Cookies in Chrome and Firefox

## Chrome Cookie Management
### View Cookies
1. Open Developer Tools (F12)
2. Go to Application tab
3. Expand Cookies section

## Firefox Cookie Management
Similar process with slight differences...
`,
    author: 'EduTools Team',
    tags: ['cookies', 'chrome', 'firefox', 'tutorial']
  },
  {
    slug: 'effective-study-notes',
    title: 'Creating Effective Study Notes: A Complete Guide',
    category: 'Tutorials',
    publishDate: '2026-04-10',
    excerpt: 'Master the art of note-taking with proven techniques for better retention and understanding.',
    featuredImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800',
    content: `# Creating Effective Study Notes

## The Cornell Method
Divide your page into sections...

## Mind Mapping
Visual representation of concepts...

## Digital vs Handwritten Notes
Pros and cons of each approach...
`,
    author: 'Emma Williams',
    tags: ['study', 'notes', 'tutorial']
  },
  {
    slug: 'free-educational-resources',
    title: 'Ultimate Guide to Free Educational Resources',
    category: 'Online Tools',
    publishDate: '2026-04-08',
    excerpt: 'Access quality education without breaking the bank with these free resources.',
    featuredImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
    content: `# Ultimate Guide to Free Educational Resources

## MOOC Platforms
- Coursera (audit mode)
- edX
- FutureLearn

## YouTube Channels
Educational content creators...

## Open Educational Resources
Textbooks, courses, and more...
`,
    author: 'David Lee',
    tags: ['free', 'resources', 'education']
  }
];
