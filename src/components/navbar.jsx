import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <>
      {/* Navbar */}
      <nav className="bg-white dark:bg-gray-900 py-4 z-50">
        <div className="container mx-auto px-8 md:px-12 lg:px-16">
          <div className="w-full flex flex-row justify-between items-center gap-8">

            {/* Logo and Description */}
            <Link href="https://www.nbamathhoops.com/" className="flex flex-col items-start">
              <Image
                src="https://www.nbamathhoops.com/volumes/brand/NMH-Logo-V2.svg"
                alt="NBA Math Hoops logo"
                width={120}
                height={96}
                priority
              />
              <p className="text-xs leading-tight text-gray-700 dark:text-gray-300 mt-2">
                A Learn Fresh Program
              </p>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex flex-row items-center gap-8">
              <Link href="/" className="font-bold text-gray-800 dark:text-white hover:text-red-500 transition-all">Home</Link>
              <Link href="/about" className="font-bold text-gray-800 dark:text-white hover:text-red-500 transition-all">About</Link>
              <Link href="/experience" className="font-bold text-gray-800 dark:text-white hover:text-red-500 transition-all">Experience</Link>
              <Link href="/impact" className="font-bold text-gray-800 dark:text-white hover:text-red-500 transition-all">Impact</Link>
              <Link href="/donate" className="font-bold text-gray-800 dark:text-white hover:text-red-500 transition-all">Donate</Link>
              <Link href="/apps" className="font-bold text-gray-800 dark:text-white hover:text-red-500 transition-all">Apps</Link>
              <Link href="/contact" className="font-bold text-gray-800 dark:text-white hover:text-red-500 transition-all">Contact</Link>

              {/* Learn Fresh Logo */}
              <div className="flex gap-2 items-center">
                <Image
                  src="https://math-hoops.files.svdcdn.com/production/NMH-LF-Logo.svg?dm=1694188905"
                  alt="Learn Fresh icon"
                  width={40}
                  height={40}
                />
                <a href="https://learnfresh.org/" target="_blank" rel="noopener noreferrer" className="font-bold text-gray-800 dark:text-white hover:text-red-500 transition-all">
                  Learn Fresh
                </a>
              </div>

              <Link href="/training" className="font-bold text-gray-800 dark:text-white hover:text-red-500 transition-all">Sign Up</Link>
            </div>

            {/* Mobile Menu Button - لم يتم تفعيله بعد */}
            <button type="button" className="inline-flex items-center p-2 text-sm text-gray-500 dark:text-gray-300 rounded-lg lg:hidden hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:focus:ring-gray-600">
              <span className="sr-only">Open main menu</span>
              <svg className="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path>
              </svg>
            </button>

          </div>
        </div>
      </nav>

      {/* Banner Section */}
      <section className="relative w-full h-[80vh] lg:h-[100vh]">
        <div className="w-full flex flex-col items-start gap-6 items-center relative">
          {/* النص */}
          <div className="md:max-w-2xl text-center z-20">
            <h1 className="font-display font-bold uppercase tracking-wide text-xl md:text-6xl text-white">
              Early math education is crucial for success in STEM.
            </h1>
          </div>

          {/* التعتيم */}
          <div className="absolute inset-0 w-full h-full bg-black opacity-30 z-10"></div>

          {/* الصورة */}
        
        </div>
      </section>
    </>
  );
}
