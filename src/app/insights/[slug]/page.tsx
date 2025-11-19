import { notFound } from 'next/navigation';
import Link from 'next/link';
import { marked } from 'marked';
import { getPostBySlug as getNotionPostBySlug, getAllPostSlugs as getAllNotionPostSlugs, validateNotionConfig, type StrataPost } from '../../../lib/notion-client';
import { getPostBySlug, getAllPostSlugs } from '../../../lib/posts';
import { Post } from '../../../types/blog';

// Type guard to check if post is from Notion
function isStrataPost(post: StrataPost | Post): post is StrataPost {
  return 'tags' in post && 'publishedAt' in post;
}

// Generate static params for all post slugs
export async function generateStaticParams() {
  let slugs: string[] = [];
  
  // Try Notion first, fallback to static posts
  if (validateNotionConfig()) {
    try {
      slugs = await getAllNotionPostSlugs();
    } catch (error) {
      console.error('Error fetching Notion slugs:', error);
      slugs = await getAllPostSlugs();
    }
  } else {
    slugs = await getAllPostSlugs();
  }
  
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

// Generate metadata for each post
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  let post = null;
  
  // Try Notion first, fallback to static posts
  if (validateNotionConfig()) {
    try {
      post = await getNotionPostBySlug(resolvedParams.slug);
    } catch (error) {
      console.error('Error fetching Notion post for metadata:', error);
    }
  }
  
  if (!post) {
    post = await getPostBySlug(resolvedParams.slug);
  }
  
  if (!post) {
    return {
      title: 'Post Not Found - STRATAA',
    };
  }
  
  return {
    title: `${post.title} - STRATAA`,
    description: post.excerpt,
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  let post = null;
  
  // Try Notion first, fallback to static posts
  if (validateNotionConfig()) {
    try {
      post = await getNotionPostBySlug(resolvedParams.slug);
    } catch (error) {
      console.error('Error fetching Notion post:', error);
    }
  }
  
  if (!post) {
    post = await getPostBySlug(resolvedParams.slug);
  }
  
  if (!post) {
    notFound();
  }
  
  return (
    <div className="py-16 md:py-24">
      {/* Thin red line at top */}
      <div className="w-full h-px bg-strata-red mb-16"></div>
      
      <article className="max-w-4xl mx-auto space-y-12">
        {/* Header Section */}
        <header className="space-y-8">
          {/* Label row: Section + Date */}
          <div className="flex items-center space-x-6 text-xs font-inter font-medium small-caps">
            <span className="text-gray-900">
              {isStrataPost(post) ? post.tags[0] || 'Insight' : (post as Post).section || 'Insight'}
            </span>
            <span className="text-gray-500">
              {isStrataPost(post)
                ? (post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  }) : '')
                : (post as Post).date
              }
            </span>
          </div>
          
          {/* Giant serif title in red */}
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight text-strata-red">
            {post.title}
          </h1>
          
          {/* Optional dek (short summary) - using excerpt for StrataPost */}
          {(('dek' in post && post.dek) || ('excerpt' in post && post.excerpt)) && (
            <p className="font-inter text-xl md:text-2xl text-gray-600 leading-relaxed max-w-3xl">
              {'dek' in post ? post.dek : post.excerpt}
            </p>
          )}
        </header>
        
        {/* Article Body */}
        <div className="max-w-3xl">
          <div 
            className="article-content font-inter text-lg leading-relaxed text-gray-800"
            dangerouslySetInnerHTML={{ 
              __html: post.content ? marked(post.content) : '' 
            }}
          />
        </div>
      </article>
      
      {/* Back to insights link */}
      <div className="max-w-4xl mx-auto mt-20 pt-12 border-t border-gray-100">
        <Link 
          href="/#insights"
          className="inline-flex items-center space-x-2 font-inter text-sm font-medium tracking-wide uppercase text-gray-600 hover:text-strata-red transition-colors duration-200"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back to Insights</span>
        </Link>
      </div>
    </div>
  );
}
