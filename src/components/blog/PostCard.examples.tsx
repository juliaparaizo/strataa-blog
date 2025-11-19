/**
 * PostCard Component Usage Examples
 * 
 * The PostCard component is a reusable editorial-style card component 
 * that follows the STRATAA design system with magazine-quality typography.
 */

import { PostCard } from './PostCard';
import { Post } from '../../types/blog';

// Example usage in a blog list page
export function BlogListExample() {
  const posts: Post[] = [
    {
      slug: "example-post",
      title: "Example Strategic Analysis",
      excerpt: "This is an example of how strategic analysis can be presented in our editorial format.",
      date: "November 18, 2025",
      tags: ["Strategy", "Analysis"]
    }
  ];

  return (
    <section className="py-20">
      <div className="space-y-0">
        {posts.map((post) => (
          <PostCard
            key={post.slug}
            slug={post.slug}
            title={post.title}
            excerpt={post.excerpt}
            date={post.date}
            section="Analysis"  // Custom section label
            tags={post.tags}
            showRedRule={true}   // Show red divider (default)
          />
        ))}
      </div>
    </section>
  );
}

// Example usage without red rules (e.g., in a sidebar)
export function RelatedPostsExample() {
  const relatedPosts: Post[] = [
    {
      slug: "related-post",
      title: "Related Strategic Insight",
      excerpt: "A shorter example for related posts section.",
      date: "November 15, 2025",
      tags: ["Strategy"]
    }
  ];

  return (
    <aside className="space-y-8">
      <h3 className="font-playfair text-2xl font-semibold">Related Insights</h3>
      {relatedPosts.map((post) => (
        <PostCard
          key={post.slug}
          slug={post.slug}
          title={post.title}
          excerpt={post.excerpt}
          date={post.date}
          section="Related"
          tags={post.tags}
          showRedRule={false}  // No red divider for sidebar
        />
      ))}
    </aside>
  );
}
