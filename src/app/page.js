"use client";

import Image from "next/image";
import menuData from "@/data/menu.json";
import { useCart } from "@/context/CartContext";

export default function Home() {
  const { addToCart } = useCart();

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full overflow-hidden bg-zinc-900">
        <Image
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop"
          alt="Gourmet Burger"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="container-custom relative flex h-full flex-col justify-center gap-6">
          <span className="w-fit rounded-full bg-primary/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary backdrop-blur-sm">
            Fresh & Delicious
          </span>
          <h1 className="max-w-2xl font-outfit text-5xl font-extrabold leading-[1.1] text-white md:text-7xl">
            Savor the Art of <span className="text-primary">Fine Dining</span>
          </h1>
          <p className="max-w-lg text-lg text-zinc-300 leading-relaxed">
            Discover a world of exquisite flavors, crafted with passion and delivered straight to your doorstep.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <button 
              onClick={() => {
                const firstItem = menuData[1]; // Grilled Chicken Burger
                addToCart(firstItem);
              }}
              className="rounded-full bg-primary px-8 py-4 text-sm font-bold text-white transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
            >
              Order Your Meal
            </button>
            <button className="rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/20">
              View Menu
            </button>
          </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section className="container-custom">
        <div className="flex flex-col items-center justify-center gap-4 text-center mb-16">
          <h2 className="font-outfit text-4xl font-bold text-foreground">Our Popular Dishes</h2>
          <div className="h-1 w-20 bg-primary rounded-full"></div>
          <p className="max-w-2xl text-zinc-500 text-sm">
            Handpicked favorites from our master chefs, prepared with the finest seasonal ingredients.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {menuData.slice(0, 4).map((item) => (
            <div 
              key={item.id} 
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-zinc-100"
            >
              <div className="relative h-48 w-full overflow-hidden bg-zinc-100">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                
                <button 
                  onClick={() => addToCart(item)}
                  className="absolute bottom-3 right-3 h-10 w-10 bg-white rounded-full shadow-lg flex items-center justify-center text-primary transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary hover:text-white"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                </button>

                <div className="absolute top-3 left-3">
                  <span className="rounded-lg bg-primary px-2.5 py-1 text-xs font-bold text-white shadow-lg shadow-primary/20">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex flex-grow flex-col p-4">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-primary">
                    {item.category}
                  </span>
                </div>
                <h3 className="font-outfit text-base font-bold text-foreground mb-1 group-hover:text-primary transition-colors line-clamp-1">
                  {item.name}
                </h3>
                <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed mb-4 flex-grow">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between pt-3 border-t border-zinc-50">
                   <div className="flex gap-1">
                      {item.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="px-1.5 py-0.5 bg-zinc-50 text-[8px] font-bold text-zinc-400 rounded uppercase tracking-tighter border border-zinc-100">
                              {tag}
                          </span>
                      ))}
                   </div>
                   <button 
                     onClick={() => addToCart(item)}
                     className="text-[10px] font-bold text-zinc-400 hover:text-primary transition-colors uppercase tracking-widest"
                   >
                     Quick Add +
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-zinc-50 py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-truck"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-5h-7v6h2"/><path d="M13 9h4"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>
              </div>
              <h4 className="font-outfit text-lg font-bold">Fast Delivery</h4>
              <p className="text-sm text-zinc-500">Your food is delivered hot and fresh within 30 minutes of preparation.</p>
            </div>
            <div className="flex flex-col items-center text-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-leaf"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C10.95 14 11 12 11 12s2 2 2 6c0 1.25-.43 3-2 3H2Z"/></svg>
              </div>
              <h4 className="font-outfit text-lg font-bold">Fresh Ingredients</h4>
              <p className="text-sm text-zinc-500">We use only organic and locally sourced ingredients for every meal.</p>
            </div>
            <div className="flex flex-col items-center text-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-utensils"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>
              </div>
              <h4 className="font-outfit text-lg font-bold">Expert Chefs</h4>
              <p className="text-sm text-zinc-500">Our dishes are crafted by world-class chefs with years of experience.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
