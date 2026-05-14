import { Star, ShoppingCart, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function GearPage() {
  const reviews = [
    {
      name: "Apex Pro Sparring Gloves",
      rating: 4.9,
      price: "$129.99",
      image: "🧤",
      pros: ["Exceptional wrist support", "Long-lasting padding", "Genuine leather"],
      tag: "Best Overall"
    },
    {
      name: "Strikeforce Shin Guards",
      rating: 4.7,
      price: "$89.95",
      image: "🦵",
      pros: ["Ultra-lightweight", "No-slip lining", "Contoured fit"],
      tag: "Top Rated"
    },
    {
      name: "Titan BJJ Gi - V4",
      rating: 4.8,
      price: "$159.00",
      image: "🥋",
      pros: ["Pre-shrunk fabric", "Reinforced stitching", "Competition legal"],
      tag: "BJJ Pick"
    }
  ];

  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <h1 className="text-4xl font-extrabold uppercase italic tracking-tighter mb-4">Gear Reviews</h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl">
            We test the latest MMA equipment so you don't have to. Real feedback from real fighters.
          </p>
        </div>
        <div className="bg-zinc-100 dark:bg-zinc-900 p-4 rounded-sm border border-zinc-200 dark:border-zinc-800">
          <p className="text-sm font-medium italic">"The right gear isn't just about performance, it's about longevity."</p>
        </div>
      </div>

      <div className="space-y-8">
        {reviews.map((item, i) => (
          <div key={i} className="flex flex-col lg:flex-row gap-8 p-8 border border-zinc-200 dark:border-zinc-800 rounded-sm bg-white dark:bg-zinc-950 hover:shadow-xl transition-shadow">
            <div className="w-full lg:w-1/4 aspect-square bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-7xl rounded-sm">
              {item.image}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-zinc-900 text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-widest">{item.tag}</span>
                <div className="flex items-center text-yellow-500">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="ml-1 text-sm font-bold text-zinc-900 dark:text-white">{item.rating}</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold uppercase mb-4">{item.name}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <h4 className="text-xs font-bold uppercase text-zinc-400 mb-2">Key Features</h4>
                  <ul className="space-y-1">
                    {item.pros.map((pro, j) => (
                      <li key={j} className="text-sm flex items-center gap-2">
                        <div className="h-1 w-1 bg-red-600 rounded-full" /> {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col justify-center items-end">
                  <span className="text-3xl font-black text-red-600 mb-2">{item.price}</span>
                  <p className="text-xs text-zinc-500 italic">MSRP at time of review</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link 
                  href="https://amazon.com" 
                  target="_blank"
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 uppercase text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  View on Amazon <ExternalLink className="h-4 w-4" />
                </Link>
                <Link 
                  href={`/gear/${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="flex-1 border-2 border-zinc-900 dark:border-white hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-black font-bold py-3 uppercase text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  Full Review <ShoppingCart className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center text-zinc-500 text-sm italic">
        * The Octagon Edge is participant in various affiliate programs. We may earn a commission on purchases made through our links.
      </div>
    </div>
  );
}
