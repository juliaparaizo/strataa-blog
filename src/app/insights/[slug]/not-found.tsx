import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <div className="space-y-8">
        <h1 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900">
          Article Not Found
        </h1>
        <p className="font-inter text-xl text-gray-600 max-w-lg mx-auto">
          The article you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>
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
