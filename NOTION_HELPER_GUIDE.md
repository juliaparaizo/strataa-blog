# STRATAA Notion Helper Usage Guide

This document shows how to use the new TypeScript Notion helper module (`notion-client.ts`) to fetch blog posts from your Notion database.

## Setup

1. **Environment Variables**: Make sure these are set in your `.env.local`:
   ```
   NOTION_TOKEN=secret_your_integration_token_here
   NOTION_DATABASE_ID=your_database_id_here
   ```

2. **Database Schema**: Your Notion database should have these properties:
   - **Title** (Title type) - The post title
   - **Slug** (Rich Text) - URL slug
   - **Excerpt** (Rich Text) - Post summary
   - **Content** (Rich Text) - Post body content
   - **Tags** (Multi-select) - Topic tags
   - **Published At** (Date) - Publication date
   - **Status** (Select) - Options: "Draft", "Published", "Archived"

## Usage Examples

### Basic Usage

```typescript
import { 
  getAllPosts, 
  getPostBySlug, 
  getPublishedPosts,
  validateNotionConfig 
} from './lib/notion-client';

// Check if Notion is configured
if (validateNotionConfig()) {
  console.log('Notion is properly configured!');
}

// Get all published posts
const posts = await getPublishedPosts();
console.log(`Found ${posts.length} published posts`);

// Get all posts regardless of status
const allPosts = await getAllPosts();

// Get only draft posts
const drafts = await getAllPosts('Draft');

// Get a specific post by slug
const post = await getPostBySlug('ai-corporate-governance');
if (post) {
  console.log(`Found post: ${post.title}`);
}
```

### Using with Next.js Pages

```typescript
// app/page.tsx
import { getPublishedPosts } from '../lib/notion-client';

export default async function HomePage() {
  const posts = await getPublishedPosts();
  
  return (
    <div>
      <h1>Latest Posts</h1>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
          <div>Tags: {post.tags.join(', ')}</div>
          <time>{post.publishedAt}</time>
        </article>
      ))}
    </div>
  );
}
```

### Using with Dynamic Routes

```typescript
// app/blog/[slug]/page.tsx
import { getPostBySlug, getAllPostSlugs } from '../../../lib/notion-client';

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map(slug => ({ slug }));
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  
  if (!post) {
    notFound();
  }
  
  return (
    <article>
      <h1>{post.title}</h1>
      <div>{post.content}</div>
    </article>
  );
}
```

## Type Safety

The helper provides full TypeScript support with the `StrataPost` interface:

```typescript
interface StrataPost {
  id: string;           // Notion page ID
  slug: string;         // URL slug
  title: string;        // Post title
  excerpt: string;      // Short description
  content: string;      // Full content
  tags: string[];       // Array of tag names
  publishedAt: string | null;  // ISO date string
  status: 'Draft' | 'Published' | 'Archived';
}
```

## Error Handling

The helper includes comprehensive error handling:

- **Missing Environment Variables**: Functions return empty arrays/null if Notion isn't configured
- **API Errors**: Network or permission errors are caught and logged
- **Invalid Data**: Posts without required fields (slug, title) are filtered out
- **Graceful Degradation**: Your app can fall back to static content when Notion is unavailable

## Performance Considerations

- **Caching**: Consider implementing caching for production use
- **ISR**: Use Next.js Incremental Static Regeneration to balance performance and freshness
- **Filtering**: Use status filters to avoid fetching unnecessary data

```typescript
// Only fetch published posts for better performance
const posts = await getAllPosts('Published');

// Or use the convenience function
const posts = await getPublishedPosts();
```

## Migration from Old Helper

If you're migrating from the previous `notion.ts` helper:

1. **Import Changes**:
   ```typescript
   // Old
   import { getNotionPosts } from './notion';
   
   // New
   import { getPublishedPosts } from './notion-client';
   ```

2. **Function Names**:
   - `getNotionPosts()` → `getPublishedPosts()` or `getAllPosts('Published')`
   - `getNotionPostBySlug()` → `getPostBySlug()`

3. **Return Types**: The new helper returns `StrataPost[]` instead of custom post formats
