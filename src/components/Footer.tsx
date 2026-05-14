import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-400 py-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white font-bold text-lg mb-4 uppercase tracking-wider">The Octagon Edge</h3>
            <p className="max-w-xs mb-4">
              The ultimate resource for MMA fighters and fans. Training guides, gear reviews, and performance nutrition to help you level up your game.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/training" className="hover:text-red-500 transition-colors">Training Guides</Link></li>
              <li><Link href="/gear" className="hover:text-red-500 transition-colors">Best MMA Gear</Link></li>
              <li><Link href="/nutrition" className="hover:text-red-500 transition-colors">Fighter Nutrition</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Monetization</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-red-500 transition-colors">Affiliate Disclosure</Link></li>
              <li><Link href="#" className="hover:text-red-500 transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-red-500 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-zinc-900 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} The Octagon Edge. All rights reserved. Some links may be affiliate links.</p>
        </div>
      </div>
    </footer>
  );
}
