# EduTools Guide

A modern, clean blog-style website focused on Cookies, Tutorials, and Online Tools for education.

## 🚀 Features

- **Modern Design**: Clean, professional UI with gradient headers and card-based layouts
- **Three Main Categories**:
  - 🍪 **Cookies**: Guides and tips for managing cookies on educational platforms
  - 📚 **Tutorials**: Step-by-step guides for learning new skills
  - 🛠️ **Online Tools**: Interactive web tools to boost productivity

- **Key Pages**:
  - Homepage with hero section and featured articles
  - Category pages with grid layouts and pagination
  - Individual article pages with table of contents
  - Interactive Online Tools page
  - Search functionality
  - Blog listing page

- **Interactive Tools**:
  - Grade Calculator
  - GPA Calculator
  - Password Generator
  - Pomodoro Timer
  - Study Schedule Generator (coming soon)
  - Unit Converter (coming soon)

- **Responsive Design**: Fully responsive for mobile and desktop
- **SEO Optimized**: Proper metadata and semantic HTML
- **Fast Loading**: Built with Next.js 14 and Turbopack

## 🛠️ Tech Stack

- **Framework**: Next.js 16.2.4 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Turbopack
- **Package Manager**: npm

## 📁 Project Structure

```
edutools-guide/
├── src/
│   ├── app/
│   │   ├── article/[slug]/     # Individual article pages
│   │   ├── blog/               # Blog listing page
│   │   ├── category/[category]/# Category pages
│   │   ├── search/             # Search page
│   │   ├── tools/              # Online tools page
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Homepage
│   ├── components/
│   │   ├── ArticleCard.tsx     # Article card component
│   │   ├── Footer.tsx          # Footer component
│   │   ├── Header.tsx          # Header with navigation
│   │   └── Sidebar.tsx         # Sidebar with CTAs
│   └── types/
│       └── data.ts             # TypeScript types and sample data
├── public/                     # Static assets
├── package.json
└── README.md
```

## 🚀 Getting Started

### Installation

1. Navigate to the project directory:
```bash
cd edutools-guide
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Adding Content

### Adding New Articles

Edit `src/types/data.ts` and add new articles to the `SAMPLE_ARTICLES` array:

```typescript
{
  slug: 'your-article-slug',
  title: 'Your Article Title',
  category: 'Cookies' | 'Tutorials' | 'Online Tools',
  publishDate: '2026-04-21',
  excerpt: 'Brief description of the article',
  featuredImage: 'https://image-url.com/image.jpg',
  content: `# Your Article Content

## Section 1
Content here...

## Section 2
More content...
`,
  author: 'Author Name',
  tags: ['tag1', 'tag2']
}
```

### Adding New Tools

Edit `src/app/tools/page.tsx` and add new tools to the `tools` array, then implement the tool interface in the selected tool section.

## 🎨 Customization

### Colors

The website uses a purple/red gradient theme. To customize, modify the Tailwind classes in the components:

- Header gradient: `from-purple-600 via-purple-500 to-red-500`
- Accent color: `purple-600`

### Adding Categories

To add new categories:

1. Update `CATEGORIES` array in `src/types/data.ts`
2. Update the category icon mapping in `src/app/category/[category]/page.tsx`
3. Update navigation in `src/components/Header.tsx`

## 📄 Pages Overview

### Homepage (`/`)
- Hero section with featured article
- Recent articles grid
- Category quick access cards
- Sidebar with CTA, newsletter, and popular tags

### Category Pages (`/category/[category]`)
- Dynamic category header
- Article grid with pagination
- Filtered by category

### Article Page (`/article/[slug]`)
- Large featured image
- Auto-generated table of contents
- Clean readable content
- Share buttons
- Tags

### Online Tools (`/tools`)
- Interactive tool selector
- Built-in calculators and generators
- More tools coming soon

### Search (`/search`)
- Real-time search
- Filter by title, excerpt, and tags

### Blog (`/blog`)
- All articles listing
- Pagination support

## 🔧 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 📱 Responsive Design

The website is fully responsive with breakpoints at:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🎯 Future Enhancements

- [ ] Dark mode toggle
- [ ] Newsletter integration (Mailchimp/ConvertKit)
- [ ] Comment system (Disqus/Giscus)
- [ ] More interactive tools
- [ ] User accounts and bookmarks
- [ ] Advanced search filters
- [ ] RSS feed
- [ ] Sitemap generation
- [ ] Analytics integration

## 📄 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🙏 Support

If you find this project helpful, consider supporting:
- Submit tools or guest posts
- Share with others
- Donate via the donation page

---

Built with ❤️ using Next.js and Tailwind CSS
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
