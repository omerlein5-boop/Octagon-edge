import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function TrainingPage() {
  const guides = [
    {
      title: "Boxing Fundamentals for MMA",
      description: "Learn how to adapt traditional boxing for the 4oz gloves and the threat of the takedown.",
      level: "Beginner",
      duration: "4 Weeks"
    },
    {
      title: "The Clinch Masterclass",
      description: "Dominating the tie-up. Knees, elbows, and takedown entries from the Muay Thai clinch.",
      level: "Intermediate",
      duration: "6 Weeks"
    },
    {
      title: "Defensive Wrestling",
      description: "Keep the fight on your feet. Sprawls, underhooks, and cage-wall escapes.",
      level: "All Levels",
      duration: "Ongoing"
    }
  ];

  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      <h1 className="text-4xl font-extrabold uppercase italic tracking-tighter mb-4">Training Guides</h1>
      <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-12 max-w-3xl">
        Built by professionals. These guides cover the technical and physical requirements to compete at the highest level.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {guides.map((guide, i) => (
          <div key={i} className="border border-zinc-200 dark:border-zinc-800 p-6 rounded-sm bg-zinc-50 dark:bg-zinc-900/50">
            <div className="flex justify-between items-start mb-4">
              <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider">{guide.level}</span>
              <span className="text-zinc-500 text-xs font-medium">{guide.duration}</span>
            </div>
            <h3 className="text-xl font-bold mb-2 uppercase">{guide.title}</h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-6 text-sm">
              {guide.description}
            </p>
            <ul className="space-y-2 mb-8">
              <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-red-600" /> Video Tutorials</li>
              <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-red-600" /> Drilling Sheets</li>
              <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-red-600" /> Progress Tracking</li>
            </ul>
            <Link 
              href={`/training/${guide.title.toLowerCase().replace(/\s+/g, '-')}`}
              className="block w-full bg-zinc-900 dark:bg-white text-white dark:text-black font-bold py-3 uppercase text-sm text-center hover:bg-red-600 dark:hover:bg-red-600 dark:hover:text-white transition-colors"
            >
              Access Guide
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-20 bg-black text-white p-12 rounded-sm border-l-4 border-red-600">
        <h2 className="text-2xl font-bold uppercase mb-4">Custom Strength Program</h2>
        <p className="mb-8 opacity-80 max-w-2xl">
          Need a program tailored to your weight class and experience? Our coaches build custom S&C protocols for active competitors.
        </p>
        <Link 
          href="/contact?subject=custom-program"
          className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 font-bold uppercase transition-colors"
        >
          Get a Quote
        </Link>
      </div>
    </div>
  );
}
