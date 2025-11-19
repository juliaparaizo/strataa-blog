import { PostCard } from '../components/blog/PostCard';
import { FadeInView } from '../components/animation/FadeInView';
import { BioelectricHealing } from '../components/sections/BioelectricHealing';
import { getPublishedPosts, validateNotionConfig } from '../lib/notion-client';
import { getPosts } from '../lib/posts';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'STRATAA - An Ecosystem of Wellness',
  description: 'At STRATAA, wellness is layered — from injury recovery and performance to confidence and community. We are redefining how health connects.',
  openGraph: {
    title: 'STRATAA - An Ecosystem of Wellness',
    description: 'At STRATAA, wellness is layered — from injury recovery and performance to confidence and community. We are redefining how health connects.',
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
          // Include all posts with titles and slugs (remove strict date filtering for now)
          return post.title && post.slug;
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
          section: post.tags[0] || 'Insight',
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
                At STRATAA, wellness is layered — from injury recovery and performance to confidence and community. 
                We are redefining how health connects.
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
              Scroll to Insights
            </p>
          </a>
        </FadeInView>
      </section>

      {/* The Body Philosophy Section */}
      <section className="py-24 md:py-32">
        <FadeInView>
          <div className="text-center mb-20 md:mb-28">
            <div className="w-24 h-px bg-strata-red mx-auto mb-8"></div>
            <h2 className="font-futura text-5xl md:text-6xl font-bold text-strata-red uppercase tracking-wide">
              The Body Philosophy
            </h2>
          </div>
        </FadeInView>

        {/* Three Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-20 max-w-6xl mx-auto">
          {/* Pain Management */}
          <FadeInView delay={0.1}>
            <div className="text-center space-y-6 px-4">
              {/* Minimalist Circle Icon */}
              <div className="flex justify-center mb-8">
                <div className="w-16 h-16 rounded-full border-2 border-strata-red flex items-center justify-center">
                  <div className="w-3 h-3 bg-strata-red rounded-full"></div>
                </div>
              </div>
              
              <h3 className="font-futura text-2xl md:text-3xl font-bold text-strata-red uppercase tracking-wide">
                Pain Management
              </h3>
              
              <p className="font-futura text-lg text-gray-600 leading-relaxed max-w-xs mx-auto">
                Strategic intervention where discomfort meets precision therapy. 
                Beyond relief, toward restoration.
              </p>
            </div>
          </FadeInView>

          {/* Ligament Rehab */}
          <FadeInView delay={0.2}>
            <div className="text-center space-y-6 px-4">
              {/* Minimalist Triangle Icon */}
              <div className="flex justify-center mb-8">
                <div className="w-16 h-16 flex items-center justify-center">
                  <div className="w-0 h-0 border-l-6 border-r-6 border-b-10 border-l-transparent border-r-transparent border-b-strata-red"></div>
                </div>
              </div>
              
              <h3 className="font-futura text-2xl md:text-3xl font-bold text-strata-red uppercase tracking-wide">
                Ligament Rehab
              </h3>
              
              <p className="font-futura text-lg text-gray-600 leading-relaxed max-w-xs mx-auto">
                Structural rebuilding through evidence-based protocols. 
                Stability redefined at the cellular level.
              </p>
            </div>
          </FadeInView>

          {/* Therapeutic Massage */}
          <FadeInView delay={0.3}>
            <div className="text-center space-y-6 px-4">
              {/* Minimalist Line Icon */}
              <div className="flex justify-center mb-8">
                <div className="w-16 h-16 flex items-center justify-center">
                  <div className="space-y-2">
                    <div className="w-12 h-0.5 bg-strata-red"></div>
                    <div className="w-8 h-0.5 bg-strata-red ml-2"></div>
                    <div className="w-12 h-0.5 bg-strata-red"></div>
                  </div>
                </div>
              </div>
              
              <h3 className="font-futura text-2xl md:text-3xl font-bold text-strata-red uppercase tracking-wide">
                Therapeutic Massage
              </h3>
              
              <p className="font-futura text-lg text-gray-600 leading-relaxed max-w-xs mx-auto">
                Intentional touch as catalyst for recovery. 
                Where manual therapy meets movement science.
              </p>
            </div>
          </FadeInView>
        </div>
      </section>

      {/* The Body | Bioelectric Healing Section */}
      <BioelectricHealing />

      {/* Editorial Blog Articles */}
      <section className="py-24 md:py-40" id="insights">
        <FadeInView>
          <div className="mb-24 md:mb-32">
            <h2 className="font-futura text-5xl md:text-6xl lg:text-7xl font-bold text-strata-red leading-[0.9] mb-8 uppercase">
              Latest Insights
            </h2>
            <p className="font-futura text-xl md:text-2xl text-gray-600 max-w-4xl leading-[1.6]">
              Perspectives on wellness, recovery, and the intersection of health and performance.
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
                section={post.section || "Insight"}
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

      {/* Contact Section */}
      <section className="py-24 md:py-40" id="contact">
        <FadeInView>
          <div className="text-center mb-20 md:mb-28">
            <div className="w-24 h-px bg-strata-red mx-auto mb-8"></div>
            <h2 className="font-futura text-5xl md:text-6xl lg:text-7xl font-bold text-strata-red leading-[0.9] mb-8 uppercase">
              Get Started
            </h2>
            <p className="font-futura text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-[1.6]">
              Ready to begin your journey to optimal health and performance?
            </p>
          </div>
        </FadeInView>

        <div className="max-w-4xl mx-auto">
          <FadeInView delay={0.2}>
            <div className="text-center space-y-12">
              {/* Get Started Button */}
              <div>
                <a 
                  href="https://app.portraitcare.com/booking/medspa-group/aesthetica-pllc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-strata-red text-white font-futura text-lg font-bold tracking-wide uppercase px-12 py-4 hover:bg-gray-900 transition-all duration-300 border-2 border-strata-red hover:border-gray-900"
                >
                  Get Started
                </a>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                <div className="text-center">
                  <h3 className="font-futura text-lg font-bold text-gray-900 uppercase tracking-wide mb-4">
                    Office Cell
                  </h3>
                  <a 
                    href="tel:+16027910199"
                    className="font-inter text-xl text-gray-600 hover:text-strata-red transition-colors duration-200"
                  >
                    (602) 791-0199
                  </a>
                </div>
                
                <div className="text-center">
                  <h3 className="font-futura text-lg font-bold text-gray-900 uppercase tracking-wide mb-4">
                    Office
                  </h3>
                  <a 
                    href="tel:+18332559926"
                    className="font-inter text-xl text-gray-600 hover:text-strata-red transition-colors duration-200"
                  >
                    (833) 255-9926
                  </a>
                </div>
              </div>
            </div>
          </FadeInView>
        </div>
      </section>
    </div>
  );
}
