import { Flame, Droplets, Utensils } from 'lucide-react';
import Link from 'next/link';

export default function NutritionPage() {
  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      <h1 className="text-4xl font-extrabold uppercase italic tracking-tighter mb-4">Fighter Nutrition</h1>
      <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-12 max-w-3xl">
        Fuel your performance and optimize your weight cut with science-backed protocols for combat athletes.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
        <div className="border border-zinc-200 dark:border-zinc-800 p-8 rounded-sm text-center">
          <Flame className="h-12 w-12 text-red-600 mx-auto mb-6" />
          <h3 className="text-xl font-bold mb-4 uppercase">Weight Cutting</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-8">
            Safe and effective strategies for making weight without sacrificing power or health.
          </p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            <li className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2">Macro Ratios</li>
            <li className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2">Water Loading Protocols</li>
            <li className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2">Post-Weigh In Rehydration</li>
          </ul>
          <Link href="/nutrition/weight-cutting" className="text-red-600 font-bold uppercase text-sm hover:underline">Read Protocol</Link>
        </div>

        <div className="border border-zinc-200 dark:border-zinc-800 p-8 rounded-sm text-center bg-zinc-950 text-white">
          <Utensils className="h-12 w-12 text-red-600 mx-auto mb-6" />
          <h3 className="text-xl font-bold mb-4 uppercase">Performance Fuel</h3>
          <p className="text-sm text-zinc-400 mb-8">
            How to eat during a heavy fight camp to maintain energy levels and recovery.
          </p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            <li className="flex items-center gap-2 border-b border-zinc-800 pb-2">Intra-Workout Carbs</li>
            <li className="flex items-center gap-2 border-b border-zinc-800 pb-2">Inflammation Management</li>
            <li className="flex items-center gap-2 border-b border-zinc-800 pb-2">Protein for Muscle Repair</li>
          </ul>
          <Link href="/nutrition/recipes" className="text-red-600 font-bold uppercase text-sm hover:underline">View Recipes</Link>
        </div>

        <div className="border border-zinc-200 dark:border-zinc-800 p-8 rounded-sm text-center">
          <Droplets className="h-12 w-12 text-red-600 mx-auto mb-6" />
          <h3 className="text-xl font-bold mb-4 uppercase">Supplement Stack</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-8">
            The essential supplements for MMA that actually work and are WADA compliant.
          </p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            <li className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2">Creatine for Combat</li>
            <li className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2">Electrolyte Balance</li>
            <li className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2">Joint Health Support</li>
          </ul>
          <Link href="/nutrition/supplements" className="text-red-600 font-bold uppercase text-sm hover:underline">Shop The Stack</Link>
        </div>
      </div>

      <div className="bg-zinc-50 dark:bg-zinc-900 p-12 rounded-sm border border-zinc-200 dark:border-zinc-800 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-black uppercase mb-6 tracking-tighter">Download the <span className="text-red-600 text-4xl block">Fighter Diet PDF</span></h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-8">
            Get our 7-day sample meal plan designed specifically for the final weeks of a fight camp. High protein, high performance, zero fluff.
          </p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="flex-1 px-4 py-3 bg-white dark:bg-black border border-zinc-300 dark:border-zinc-700 focus:outline-none"
            />
            <button className="bg-red-600 text-white px-6 py-3 font-bold uppercase text-sm hover:bg-red-700 transition-colors">
              Get PDF
            </button>
          </div>
        </div>
        <div className="hidden md:block bg-zinc-200 dark:bg-zinc-800 h-64 rounded-sm flex items-center justify-center text-4xl font-bold text-zinc-400">
          PDF PREVIEW
        </div>
      </div>
    </div>
  );
}
