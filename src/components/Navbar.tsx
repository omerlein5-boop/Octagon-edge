import Link from 'next/link';
import { Trophy } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-zinc-900 text-white border-b border-zinc-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <Trophy className="h-8 w-8 text-red-600" />
              <span className="font-bold text-xl tracking-tighter uppercase">The Octagon Edge</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/training" className="hover:text-red-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">Training</Link>
              <Link href="/gear" className="hover:text-red-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">Gear Reviews</Link>
              <Link href="/nutrition" className="hover:text-red-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">Nutrition</Link>
            </div>
          </div>
          <div className="md:hidden">
            {/* Mobile menu button could go here */}
          </div>
        </div>
      </div>
    </nav>
  );
}
