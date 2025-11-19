'use client';

import Link from 'next/link';

interface StrataLayoutProps {
  children: React.ReactNode;
}

export function StrataLayout({ children }: StrataLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Navigation */}
      <header className="sticky top-0 z-50 bg-white">
        <nav className="mx-auto max-w-4xl px-6 lg:px-12 xl:px-0">
          <div className="flex h-20 items-center justify-between">
            {/* STRATAA Logo */}
            <div className="flex-shrink-0">
              <Link 
                href="/"
                className="font-futura text-3xl md:text-4xl font-bold tracking-[0.15em] text-black hover:text-strata-red transition-all duration-300 uppercase"
              >
                STRATAA
              </Link>
            </div>
            
            {/* Navigation Links */}
            <div className="hidden md:block">
              <div className="flex items-center space-x-12">
                <Link
                  href="/#insights"
                  className="group font-futura text-sm font-medium text-gray-900 tracking-[0.15em] uppercase transition-all duration-300 relative"
                >
                  <span className="group-hover:text-strata-red transition-colors duration-300">Insights</span>
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-strata-red group-hover:w-full transition-all duration-300"></span>
                </Link>
                <Link
                  href="/#contact"
                  className="group font-futura text-sm font-medium text-gray-900 tracking-[0.15em] uppercase transition-all duration-300 relative"
                >
                  <span className="group-hover:text-strata-red transition-colors duration-300">Contact</span>
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-strata-red group-hover:w-full transition-all duration-300"></span>
                </Link>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                type="button"
                className="inline-flex items-center justify-center p-2 text-gray-700 hover:text-strata-red transition-colors duration-200"
                aria-controls="mobile-menu"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              </button>
            </div>
          </div>
        </nav>
        
        {/* Subtle red divider line */}
        <div className="w-full h-px bg-strata-red"></div>
      </header>

      {/* Main Content with generous whitespace */}
      <main className="mx-auto max-w-4xl px-6 py-20 md:px-12 md:py-24 lg:py-32 xl:px-0">
        {children}
      </main>
    </div>
  );
}
