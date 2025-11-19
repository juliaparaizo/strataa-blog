import { PostCard } from '../components/blog/PostCard';
import { FadeInView } from '../components/animation/FadeInView';
import { getPublishedPosts, validateNotionConfig } from '../lib/notion-client';
import { getPosts } from '../lib/posts';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'STRATAA - An Ecosystem of Wellness',
  description: 'At STRATAA, wellness is layered — from injury recovery and performance to confidence and community. We\'re redefining how health connects.',
  openGraph: {
    title: 'STRATAA - An Ecosystem of Wellness',
    description: 'At STRATAA, wellness is layered — from injury recovery and performance to confidence and community. We\'re redefining how health connects.',
    type: 'website',
  },
};

// Enable ISR to update content periodically
export const revalidate = 3600; // Revalidate every hour

export default async function Home() {
  // Fetch posts from Notion or fallback to static posts
  let posts = [];

  if (validateNotionConfig()) {
    try {
      // Get all published posts from Notion
      const notionPosts = await getPublishedPosts();

      // Filter posts where Published At <= today and sort by date descending
      const today = new Date();
      today.setHours(23, 59, 59, 999); // End of today

      posts = notionPosts
        .filter(post => {
          if (!post.publishedAt) return false;
          const publishedDate = new Date(post.publishedAt);
          return publishedDate <= today;
        })
        .sort((a, b) => {
          const dateA = new Date(a.publishedAt || 0);
          const dateB = new Date(b.publishedAt || 0);
          return dateB.getTime() - dateA.getTime(); // Descending order
        })
        .map(post => ({
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt,
          date: post.publishedAt
            ? new Date(post.publishedAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })
            : '',
          section: post.tags[0] || 'Wellness',
          tags: post.tags,
        }));

      console.log(`Loaded ${posts.length} published posts from Notion`);
    } catch (error) {
      console.error('Error fetching posts from Notion:', error);
      // Fallback to static posts
      posts = await getPosts();
    }
  } else {
    // Use fallback posts when Notion is not configured
    posts = await getPosts();
  }
  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center py-32 -mt-20 pt-32">
        <div className="text-center md:text-left space-y-16">
          {/* Main Headline */}
          <FadeInView>
            <h1 className="font-futura text-7xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tight text-strata-red uppercase">
              An Ecosystem of Wellness
            </h1>
          </FadeInView>

          {/* Subheading */}
          <FadeInView delay={0.2}>
            <div className="space-y-8 max-w-2xl mx-auto md:mx-0">
              <p className="font-futura text-xl md:text-2xl text-gray-700 leading-[1.6] md:leading-[1.7]">
                At STRATA, wellness is layered — from injury recovery and performance to confidence and community. 
                We're redefining how health connects.
              </p>
              <p className="font-futura text-lg md:text-xl text-gray-600 leading-[1.7]">
                Where traditional treatment ends, comprehensive wellness begins.
              </p>
            </div>
          </FadeInView>
        </div>

        {/* Scroll Indicator */}
        <FadeInView delay={0.4}>
          <a
            href="#insights"
            className="flex flex-col items-center md:items-start mt-28 space-y-4 group transition-all duration-300 hover:opacity-80 cursor-pointer"
          >
            <div className="w-px h-16 bg-gray-300 group-hover:bg-strata-red transition-colors duration-300"></div>
            <p className="font-futura text-xs text-gray-500 tracking-[0.15em] uppercase group-hover:text-strata-red transition-colors duration-300">
              Scroll to Treatments
            </p>
          </a>
        </FadeInView>
      </section>

      {/* Editorial Blog Articles */}
      <section className="py-24 md:py-40" id="insights">
        <FadeInView>
          <div className="mb-24 md:mb-32">
            <h2 className="font-futura text-5xl md:text-6xl lg:text-7xl font-bold text-strata-red leading-[0.9] mb-8 uppercase">
              Treatment & Recovery
            </h2>
            <p className="font-futura text-xl md:text-2xl text-gray-600 max-w-4xl leading-[1.6]">
              Comprehensive sports medicine and injury recovery solutions in Phoenix.
            </p>
          </div>
        </FadeInView>

        {/* Articles List */}
        <div className="space-y-0">
          {posts.map((post, index) => (
            <FadeInView key={post.slug} delay={index * 0.1}>
              <PostCard
                slug={post.slug}
                title={post.title}
                excerpt={post.excerpt}
                date={post.date}
                section={post.section || "Treatment"}
                tags={post.tags}
              />
            </FadeInView>
          ))}

          {/* Final red rule */}
          <FadeInView delay={posts.length * 0.1}>
            <div className="w-full h-px bg-strata-red"></div>
          </FadeInView>
        </div>
      </section>
    </div>
  );
}
