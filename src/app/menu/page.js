"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import menuData from "@/data/menu.json";
import { useCart } from "@/context/CartContext";


const allTags = [...new Set(menuData.flatMap((item) => item.tags))];

// Group tags for smarter filtering
const dietaryTags = ["Vegetarian", "Healthy", "Light", "Fresh"];
const styleTags = ["Italian", "Classic", "Creamy", "Cold", "Premium"];
const statusTags = ["Popular", "New"];

export default function MenuPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedTags, setSelectedTags] = useState([]);
  const [priceRange, setPriceRange] = useState(25);
  const [sortBy, setSortBy] = useState("default"); // default, price-low, price-high
  const { addToCart } = useCart();



  const toggleTag = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSelectedTags([]);
    setSearchQuery("");
    setPriceRange(25);
  };

  const filteredAndSortedMenu = useMemo(() => {
    let result = menuData.filter((item) => {
      const tagsMatch = selectedTags.length === 0 || selectedTags.some(tag => item.tags.includes(tag));
      const priceMatch = item.price <= priceRange;
      const searchMatch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return tagsMatch && priceMatch && searchMatch;
    });

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedTags, searchQuery, priceRange, sortBy]);

  return (
    <div className="pb-20 bg-zinc-50/50 min-h-screen">
      {/* Premium Header */}
      <section className="bg-zinc-900 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image 
            src="https://images.unsplash.com/photo-1543353071-873f17a7a088?q=80&w=2070&auto=format&fit=crop" 
            alt="header background" 
            fill 
            className="object-cover"
          />
        </div>
        <div className="container-custom relative z-10 text-center">
            <h1 className="font-outfit text-5xl md:text-6xl font-black text-white mb-4">
                EXPLORE <span className="text-primary italic">FLAVORS</span>
            </h1>
            <p className="text-zinc-500 text-sm max-w-lg mx-auto">
                Carefully crafted dishes using only the finest ingredients, delivered straight to your door.
            </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="container-custom -mt-10 relative z-20">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Simplified Professional Sidebar */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-3xl p-8 border border-zinc-100 shadow-xl shadow-zinc-200/30 sticky top-28 flex flex-col gap-10">
              
              {/* Search Section */}
              <div className="flex flex-col gap-3">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-900 flex items-center gap-2">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  Search
                </h3>
                <div className="relative">
                  <input 
                      type="text" 
                      placeholder="What are you craving?"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl text-xs focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-zinc-300"
                  />
                </div>
              </div>

              {/* Sort By Section */}
              <div className="flex flex-col gap-3">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-900 flex items-center gap-2">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="m21 8-4-4-4 4"/><path d="M17 4v16"/></svg>
                  Sort By
                </h3>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl text-xs font-bold text-zinc-600 outline-none appearance-none cursor-pointer hover:bg-zinc-100 transition-colors"
                >
                  <option value="default">Default (Featured)</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>

              {/* Quick Picks / Mood Section */}
              <div className="flex flex-col gap-4">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-900 flex items-center gap-2">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m11 17 2 2 4-4"/><path d="M11 9H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V10c0-1.1-.9-2-2-2h-5"/><path d="M1 1h22"/><path d="M21 21v-9"/><path d="M3 21v-9"/></svg>
                  Quick Picks
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["Popular", "New", "Vegetarian", "Healthy", "Premium"].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-4 py-2 rounded-full text-[10px] font-bold transition-all border ${
                        selectedTags.includes(tag)
                          ? "bg-primary border-primary text-white shadow-md shadow-primary/20"
                          : "bg-white border-zinc-100 text-zinc-500 hover:border-zinc-300"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-900">Budget Limit</h3>
                    <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-1 rounded-md">${priceRange}</span>
                </div>
                <input 
                    type="range" 
                    min="5" 
                    max="25" 
                    step="1"
                    value={priceRange}
                    onChange={(e) => setPriceRange(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-[8px] font-bold text-zinc-300 uppercase tracking-widest">
                    <span>$5</span>
                    <span>$25</span>
                </div>
              </div>

              {/* Reset */}
              {(selectedTags.length > 0 || searchQuery !== "" || priceRange !== 25 || sortBy !== "default") && (
                <button 
                  onClick={() => {
                    clearFilters();
                    setSortBy("default");
                  }}
                  className="w-full py-3 text-primary text-[10px] font-bold uppercase tracking-widest hover:underline transition-all"
                >
                  Reset preferences
                </button>
              )}
            </div>
          </aside>

          {/* Main Grid Area */}
          <main className="flex-grow">
            {/* Results Legend */}
             <div className="flex items-center justify-between mb-8 px-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                    Displaying <span className="text-zinc-900">{filteredAndSortedMenu.length}</span> curated results
                </p>
                <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-zinc-100 rounded-full text-[9px] font-bold text-zinc-500">
                    <div className="h-1 w-1 rounded-full bg-green-500 animate-pulse" />
                    Live Menu
                </div>
             </div>

            {/* Grid Content */}
            {filteredAndSortedMenu.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-40 bg-white rounded-3xl border border-dashed border-zinc-200">
                    <div className="h-16 w-16 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-200 mb-6">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    </div>
                    <h3 className="font-outfit text-lg font-bold">No Dishes Match</h3>
                    <p className="text-zinc-400 text-xs mt-1">Try resetting your filters or adjusting price range.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                {filteredAndSortedMenu.map((item) => (
                    <div 
                        key={item.id} 
                        className="group relative flex flex-col overflow-hidden rounded-2xl bg-white transition-all duration-300 hover:shadow-2xl hover:shadow-zinc-200 border border-zinc-100"
                    >
                        <div className="relative h-32 w-full overflow-hidden bg-zinc-100">
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                            <div className="absolute top-2 left-2">
                                <span className="rounded-lg bg-zinc-900/80 backdrop-blur-md px-2 py-0.5 text-[8px] font-bold text-white shadow-sm">
                                    ${item.price.toFixed(2)}
                                </span>
                            </div>
                            <button 
                                onClick={() => addToCart(item)}
                                className="absolute bottom-2 right-2 h-8 w-8 bg-white rounded-full shadow-lg flex items-center justify-center text-primary transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary hover:text-white"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                            </button>
                        </div>

                        <div className="flex flex-grow flex-col p-3">
                            <h3 className="font-outfit text-[11px] font-bold text-foreground mb-1 group-hover:text-primary transition-colors line-clamp-1">
                                {item.name}
                            </h3>
                            <p className="text-[9px] text-zinc-400 line-clamp-1 leading-tight mb-3">
                                {item.description}
                            </p>
                            
                            <div className="flex items-center justify-end pt-2 border-t border-zinc-50 mt-auto">
                                <button 
                                    onClick={() => addToCart(item)}
                                    className="text-[8px] font-bold text-zinc-400 hover:text-primary transition-colors uppercase tracking-widest"
                                >
                                    + Add
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
