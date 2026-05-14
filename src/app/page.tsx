import Link from 'next/link';
import { ArrowRight, Shield, Target, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-white bg-[url('https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter uppercase mb-4 italic">
            Own the <span className="text-red-600">Octagon</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-8 text-zinc-300">
            Professional training guides, elite gear reviews, and performance nutrition for the modern martial artist.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/training" 
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-sm font-bold uppercase transition-colors flex items-center justify-center gap-2"
            >
              Start Training <ArrowRight className="h-5 w-5" />
            </Link>
            <Link 
              href="/gear" 
              className="bg-white hover:bg-zinc-200 text-black px-8 py-4 rounded-sm font-bold uppercase transition-colors"
            >
              Best Gear 2024
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 bg-zinc-50 dark:bg-zinc-900 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold uppercase tracking-tight mb-2">Build Your Arsenal</h2>
            <div className="h-1 w-20 bg-red-600 mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-black p-8 border border-zinc-200 dark:border-zinc-800 hover:border-red-600 transition-colors">
              <Zap className="h-12 w-12 text-red-600 mb-6" />
              <h3 className="text-xl font-bold mb-4 uppercase">Explosive Power</h3>
              <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                Master the techniques behind the world's most devastating strikers. From footwork to follow-through.
              </p>
              <Link href="/training" className="text-red-600 font-bold uppercase text-sm hover:underline flex items-center gap-1">
                View Guides <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="bg-white dark:bg-black p-8 border border-zinc-200 dark:border-zinc-800 hover:border-red-600 transition-colors">
              <Shield className="h-12 w-12 text-red-600 mb-6" />
              <h3 className="text-xl font-bold mb-4 uppercase">Elite Protection</h3>
              <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                Don't compromise on safety. We review the best gloves, shin guards, and headgear in the game.
              </p>
              <Link href="/gear" className="text-red-600 font-bold uppercase text-sm hover:underline flex items-center gap-1">
                Read Reviews <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="bg-white dark:bg-black p-8 border border-zinc-200 dark:border-zinc-800 hover:border-red-600 transition-colors">
              <Target className="h-12 w-12 text-red-600 mb-6" />
              <h3 className="text-xl font-bold mb-4 uppercase">Precision Fuel</h3>
              <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                Weight cutting strategies and supplement protocols used by top-tier professional fighters.
              </p>
              <Link href="/nutrition" className="text-red-600 font-bold uppercase text-sm hover:underline flex items-center gap-1">
                Optimize Diet <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Monetization / Newsletter Section */}
      <section className="bg-red-600 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold uppercase mb-4">Join the Inner Circle</h2>
          <p className="text-xl mb-8 opacity-90">
            Get exclusive training tips and the earliest access to gear deals directly in your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 text-black rounded-sm focus:outline-none"
            />
            <button className="bg-zinc-950 hover:bg-zinc-900 text-white px-6 py-3 rounded-sm font-bold uppercase transition-colors">
              Join Now
            </button>
          </div>
          <p className="mt-4 text-sm opacity-75 italic">
            Join 5,000+ fighters leveling up their game.
          </p>
        </div>
      </section>
    </div>
  );
}
