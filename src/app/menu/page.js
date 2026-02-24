"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import menuData from "@/data/menu.json";
import { useCart } from "@/context/CartContext";

const categories = [...new Set(menuData.map((item) => item.category))];
const allTags = [...new Set(menuData.flatMap((item) => item.tags))];

const categories = ["All", ...new Set(menuData.map((item) => item.category))];
const allTags = [...new Set(menuData.flatMap((item) => item.tags))];

// Group tags for smarter filtering
const dietaryTags = ["Vegetarian", "Healthy", "Light", "Fresh"];
const styleTags = ["Italian", "Classic", "Creamy", "Cold", "Premium"];
const statusTags = ["Popular", "New"];

export default function MenuPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedTags, setSelectedTags] = useState([]);
  const [priceRange, setPriceRange] = useState(25); // Max price in our data is around 14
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
    setActiveCategory("All");
  };

  const filteredMenu = useMemo(() => {
    return menuData.filter((item) => {
      const categoryMatch = activeCategory === "All" || item.category === activeCategory;
      const tagsMatch = selectedTags.length === 0 || selectedTags.some(tag => item.tags.includes(tag));
      const priceMatch = item.price <= priceRange;
      const searchMatch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return categoryMatch && tagsMatch && priceMatch && searchMatch;
    });
  }, [activeCategory, selectedTags, searchQuery, priceRange]);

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
          
          {/* Enhanced Professional Sidebar */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-3xl p-8 border border-zinc-100 shadow-2xl shadow-zinc-200/40 sticky top-28 flex flex-col gap-10">
              
              {/* Search Section */}
              <div className="flex flex-col gap-4">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Search Dish</h3>
                <div className="relative">
                  <input 
                      type="text" 
                      placeholder="Quick search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl text-xs focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                  <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-300" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                </div>
              </div>

              {/* Price Filter Section */}
              <div className="flex flex-col gap-5">
                <div className="flex justify-between items-center">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Price Range</h3>
                    <span className="text-xs font-bold text-primary font-outfit">Under ${priceRange}</span>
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
                <div className="flex justify-between text-[10px] font-bold text-zinc-300">
                    <span>$5</span>
                    <span>$25</span>
                </div>
              </div>

              {/* Dietary Selection */}
              <div className="flex flex-col gap-4">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Dietary Needs</h3>
                <div className="flex flex-wrap gap-2">
                  {dietaryTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-2 rounded-lg text-[10px] font-bold transition-all border ${
                        selectedTags.includes(tag)
                          ? "border-primary bg-primary text-white"
                          : "border-zinc-100 text-zinc-500 hover:border-primary active:scale-95 bg-white shadow-sm"
                      }`}
                    >
                        {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Style Selection */}
              <div className="flex flex-col gap-4">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Taste & Style</h3>
                <div className="flex flex-wrap gap-2">
                  {styleTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-2 rounded-lg text-[10px] font-bold transition-all border ${
                        selectedTags.includes(tag)
                          ? "border-zinc-900 bg-zinc-900 text-white"
                          : "border-zinc-100 text-zinc-500 hover:border-zinc-900 active:scale-95 bg-white shadow-sm"
                      }`}
                    >
                        {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reset Action */}
              {(selectedTags.length > 0 || searchQuery !== "" || activeCategory !== "All" || priceRange !== 25) && (
                <button 
                  onClick={clearFilters}
                  className="w-full mt-4 py-3 bg-zinc-50 border border-zinc-100 text-zinc-500 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-100 transition-colors flex items-center justify-center gap-2"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </aside>

          {/* Main Grid Area */}
          <main className="flex-grow">
            {/* Top Navigation Categories */}
            <div className="bg-white rounded-3xl p-3 border border-zinc-100 shadow-xl shadow-zinc-200/20 mb-10 overflow-x-auto no-scrollbar">
                <div className="flex items-center gap-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`whitespace-nowrap px-8 py-3 rounded-2xl text-xs font-bold transition-all ${
                                activeCategory === category
                                ? "bg-primary text-white shadow-lg shadow-primary/20"
                                : "text-zinc-400 hover:text-zinc-600 hover:bg-zinc-50"
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Results Legend */}
             <div className="flex items-center justify-between mb-8 px-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                    Displaying <span className="text-zinc-900">{filteredMenu.length}</span> curated results
                </p>
                <div className="flex gap-4">
                    {statusTags.map(tag => (
                        <button 
                            key={tag}
                            onClick={() => toggleTag(tag)}
                            className={`text-[10px] font-bold flex items-center gap-2 transition-colors ${selectedTags.includes(tag) ? 'text-primary' : 'text-zinc-400 hover:text-zinc-600'}`}
                        >
                            <div className={`h-1.5 w-1.5 rounded-full ${selectedTags.includes(tag) ? 'bg-primary' : 'bg-current opacity-20'}`} />
                            {tag}
                        </button>
                    ))}
                </div>
             </div>

            {/* Grid Content */}
            {filteredMenu.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-40 bg-white rounded-3xl border border-dashed border-zinc-200">
                    <div className="h-16 w-16 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-200 mb-6">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    </div>
                    <h3 className="font-outfit text-lg font-bold">No Dishes Match</h3>
                    <p className="text-zinc-400 text-xs mt-1">Try resetting your filters or adjusting price range.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                {filteredMenu.map((item) => (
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
                            
                            <div className="flex items-center justify-between pt-2 border-t border-zinc-50 mt-auto">
                                <span className="text-[8px] font-extrabold uppercase tracking-widest text-zinc-300">
                                    {item.category.split(' ')[0]}
                                </span>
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
