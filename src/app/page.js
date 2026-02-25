"use client";

import Image from "next/image";
import menuData from "@/data/menu.json";
import { useCart } from "@/context/CartContext";

export default function Home() {
  const { addToCart } = useCart();

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full overflow-hidden bg-zinc-900">
        <Image
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop"
          alt="Gourmet Burger"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="container-custom relative flex h-full flex-col justify-center gap-6">
          <span className="w-fit rounded-full bg-primary/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary backdrop-blur-sm animate-fade-in">
            Fresh & Delicious
          </span>
          <h1 className="max-w-2xl font-outfit text-5xl font-extrabold leading-[1.1] text-white md:text-7xl lg:text-8xl">
            Savor the Art of <span className="text-primary italic">Fine Dining</span>
          </h1>
          <p className="max-w-lg text-lg text-zinc-300 leading-relaxed">
            Discover a world of exquisite flavors, crafted with passion and delivered straight to your doorstep.
          </p>
          <div className="flex flex-wrap gap-4 mt-6">
            <button 
              onClick={() => {
                const firstItem = menuData[1];
                addToCart(firstItem);
              }}
              className="rounded-full bg-primary px-10 py-5 text-sm font-bold text-white transition-all hover:bg-primary/90 hover:shadow-[0_20px_50px_rgba(255,102,0,0.3)] hover:-translate-y-1"
            >
              Order Your Meal
            </button>
            <button className="rounded-full border border-white/20 bg-white/5 px-10 py-5 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/10">
              View Menu
            </button>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="container-custom pt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[
            { name: "Burgers", icon: "🍔", count: "12 Items", color: "bg-orange-50" },
            { name: "Pizza", icon: "🍕", count: "18 Items", color: "bg-red-50" },
            { name: "Pasta", icon: "🍝", count: "10 Items", color: "bg-yellow-50" },
            { name: "Drinks", icon: "🍹", count: "24 Items", color: "bg-blue-50" },
            { name: "Desserts", icon: "🍰", count: "15 Items", color: "bg-pink-50" },
            { name: "Sushi", icon: "🍣", count: "14 Items", color: "bg-emerald-50" },
          ].map((cat) => (
            <div key={cat.name} className={`group cursor-pointer p-6 rounded-[2.5rem] ${cat.color} hover:shadow-xl hover:shadow-zinc-200 transition-all duration-500 border border-transparent hover:border-white text-center`}>
              <div className="flex flex-col items-center gap-3">
                <span className="text-4xl group-hover:scale-125 transition-transform duration-500">{cat.icon}</span>
                <div>
                  <h4 className="font-outfit text-sm font-bold text-zinc-800">{cat.name}</h4>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">{cat.count}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gourmet Stats - Interactive Appeal */}
      <section className="container-custom py-10">
        <div className="bg-zinc-900 rounded-[3rem] p-10 lg:p-16 grid grid-cols-2 md:grid-cols-4 gap-10 items-center border border-white/5 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -mr-32 -mt-32" />
           {[
             { label: "Happy Clients", value: "15k+", sub: "Trust our taste" },
             { label: "Expert Chefs", value: "24", sub: "Mastery in craft" },
             { label: "Total Dishes", value: "120+", sub: "Culinary diversity" },
             { label: "Fastest Delivery", value: "20min", sub: "Average time" },
           ].map((stat, i) => (
             <div key={i} className="text-center relative z-10">
                <h3 className="text-3xl lg:text-5xl font-black text-white font-outfit mb-2">{stat.value}</h3>
                <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                <p className="text-zinc-500 text-[9px] font-medium">{stat.sub}</p>
             </div>
           ))}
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

      {/* Promo Banner Section */}
      <section className="container-custom py-10">
        <div className="relative overflow-hidden rounded-[3rem] bg-zinc-900 group">
          <div className="absolute inset-0 opacity-40">
            <Image 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop"
              alt="Promo background"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-[3s]"
            />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between p-12 lg:p-20 gap-10">
            <div className="max-w-xl text-center md:text-left">
              <span className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Limited Time Offer</span>
              <h2 className="font-outfit text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
                GET <span className="text-primary underline decoration-2 underline-offset-8">50% DISCOUNT</span> ON YOUR FIRST ORDER!
              </h2>
              <p className="text-zinc-400 mb-10 text-lg">Use code "WELCOME50" at checkout and enjoy the feast.</p>
              <button className="px-10 py-5 bg-white text-zinc-900 font-black rounded-full text-sm hover:bg-primary hover:text-white transition-all shadow-2xl shadow-white/10">
                CLAIM OFFER NOW
              </button>
            </div>
            <div className="relative h-64 w-64 lg:h-80 lg:w-80 animate-bounce-slow flex justify-center items-center">
              <div className="absolute inset-0 bg-primary rounded-full blur-[80px] opacity-20" />
              <Image 
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop"
                alt="Promo Food"
                width={320}
                height={320}
                className="object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] rotate-12"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gourmet Gallery - Visual Proof */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-primary font-bold text-[10px] uppercase tracking-[0.3em] mb-4">Visual Feast</span>
            <h2 className="font-outfit text-4xl lg:text-5xl font-black text-zinc-900 mb-6">Explore Our <span className="text-primary italic underline decoration-zinc-100 underline-offset-8">Gourmet Gallery</span></h2>
            <p className="text-zinc-400 text-sm max-w-xl">A snapshot of the passion we put into every plate. Follow our journey through flavors.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px]">
            <div className="relative overflow-hidden rounded-[2rem] md:row-span-2 group">
              <Image src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop" fill alt="Steak" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg></div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] group">
              <Image src="https://images.unsplash.com/photo-1476224483444-b4da7989938e?q=80&w=2070&auto=format&fit=crop" fill alt="Sushi" className="object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="relative overflow-hidden rounded-[2rem] md:col-span-2 group">
              <Image src="https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=2064&auto=format&fit=crop" fill alt="Dessert" className="object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="relative overflow-hidden rounded-[2rem] group">
              <Image src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop" fill alt="Breakfast" className="object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="relative overflow-hidden rounded-[2rem] md:col-span-2 group">
              <Image src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop" fill alt="Pizza" className="object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
          </div>
        </div>
      </section>

      {/* Chef's Recommendations - Product Focused */}
      <section className="bg-zinc-50 py-24">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-primary font-bold text-[10px] uppercase tracking-[0.3em] mb-4 block">Chef's Choice</span>
              <h2 className="font-outfit text-4xl lg:text-5xl font-black text-zinc-900 leading-tight">
                Special <span className="text-primary">Recommendations</span> for you
              </h2>
            </div>
            <button className="px-8 py-4 bg-zinc-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-primary transition-all">
              View All Menu
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuData.slice(4, 12).map((item) => (
              <div key={item.id} className="group bg-white rounded-[2rem] p-4 border border-zinc-100 hover:shadow-xl hover:shadow-zinc-200 transition-all duration-500">
                <div className="relative h-48 w-full mb-4 rounded-[1.5rem] overflow-hidden">
                  <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-3 right-3">
                    <span className="glass px-3 py-1.5 rounded-full text-[8px] font-black uppercase text-zinc-900 tracking-widest">
                      Chef's Pick
                    </span>
                  </div>
                </div>
                
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <span className="text-primary text-[8px] font-bold uppercase tracking-widest mb-1 block">{item.category}</span>
                    <h3 className="font-outfit text-base font-bold text-zinc-900 group-hover:text-primary transition-colors line-clamp-1">{item.name}</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black text-zinc-900 font-outfit">${item.price.toFixed(2)}</span>
                  </div>
                </div>

                <p className="text-zinc-500 text-[11px] mb-6 line-clamp-2 leading-relaxed font-medium">
                  {item.description}
                </p>

                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => addToCart(item)}
                    className="flex-grow bg-zinc-900 text-white h-11 rounded-xl font-black uppercase tracking-widest text-[9px] hover:bg-primary transition-all shadow-lg shadow-zinc-200 group-hover:shadow-primary/20"
                  >
                    Add to Cart
                  </button>
                  <button className="h-11 w-11 rounded-xl border border-zinc-100 flex items-center justify-center text-zinc-400 hover:bg-zinc-50 transition-all">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-white py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-zinc-100 rounded-full blur-[120px] -ml-48 -mb-48" />
        
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            {[
              { 
                title: "Fastest Delivery", 
                desc: "Your food arrives hot and fresh within 30 minutes, or it's on us.",
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-5h-7v6h2"/><path d="M13 9h4"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>
              },
              { 
                title: "Quality Taste", 
                desc: "We use premium local ingredients to ensure every bite is perfection.",
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C10.95 14 11 12 11 12s2 2 2 6c0 1.25-.43 3-2 3H2Z"/></svg>
              },
              { 
                title: "Table Booking", 
                desc: "Skip the queue and book your favorite spot in just a few clicks.",
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>
              }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group p-10 bg-white rounded-[3rem] border border-zinc-100/50 hover:shadow-2xl hover:shadow-zinc-200 transition-all duration-500">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/5 text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 transform group-hover:rotate-12">
                  {item.icon}
                </div>
                <h4 className="font-outfit text-xl font-black text-zinc-900 mb-4">{item.title}</h4>
                <p className="text-sm text-zinc-400 font-medium leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-zinc-50 py-32 overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="max-w-xl">
               <span className="text-primary font-bold text-[10px] uppercase tracking-[0.3em] mb-4 block">Kind words</span>
               <h2 className="font-outfit text-4xl lg:text-6xl font-black text-zinc-900 leading-tight">
                  What our <span className="text-primary">Happy Customers</span> say
               </h2>
            </div>
            <div className="flex gap-4">
               <button className="h-14 w-14 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-900 hover:text-white transition-all"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg></button>
               <button className="h-14 w-14 rounded-full bg-zinc-900 text-white flex items-center justify-center hover:bg-primary transition-all shadow-xl shadow-zinc-900/20"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg></button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Sarah J.", role: "Food Blogger", text: "The Margherita Pizza was life-changing. Fresh ingredients and the perfect crust!" },
              { name: "Michael R.", role: "CEO", text: "The best delivery experience I've had. Fast, hot, and professionally packaged." },
              { name: "Ayesha K.", role: "Influencer", text: "Highly recommend for any foodies. The flavors are sophisticated and unique." }
            ].map((usr, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-zinc-200/50 border border-zinc-100 flex flex-col gap-6">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, star) => (
                    <svg key={star} width="16" height="16" viewBox="0 0 24 24" fill="#FF6600" stroke="#FF6600" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                  ))}
                </div>
                <p className="text-zinc-600 font-medium italic leading-relaxed">"{usr.text}"</p>
                <div className="flex items-center gap-4 mt-auto">
                   <div className="h-12 w-12 rounded-full bg-zinc-100" />
                   <div>
                      <h5 className="font-bold text-zinc-900 text-sm">{usr.name}</h5>
                      <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">{usr.role}</p>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Promo / Mobile section */}
      <section className="container-custom py-20 pb-40">
        <div className="bg-primary rounded-[3.5rem] p-12 lg:p-24 flex flex-col lg:flex-row items-center gap-20 overflow-hidden relative">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full -mr-[250px] -mt-[100px]" />
           <div className="relative z-10 max-w-xl text-center lg:text-left">
              <h2 className="font-outfit text-5xl lg:text-7xl font-black text-white mb-8 leading-tight">
                Order Easily via our <span className="bg-white text-primary px-4 py-1 rotate-3 inline-block">Mobile App</span>
              </h2>
              <p className="text-white/80 text-lg mb-12 font-medium">Download the RestoEats app for exclusive deals and real-time order tracking.</p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-6">
                 <button className="bg-black text-white px-8 py-4 rounded-2xl flex items-center gap-3 hover:scale-105 transition-all">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 12c0 2.5-2 4.5-4.5 4.5S8.5 14.5 8.5 12s2-4.5 4.5-4.5 4.5 2 4.5 4.5zM13 1.5c-5.8 0-10.5 4.7-10.5 10.5s4.7 10.5 10.5 10.5 10.5-4.7 10.5-10.5S18.8 1.5 13 1.5zm0 18.5c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z"/></svg>
                    <div className="text-left">
                       <p className="text-[10px] uppercase font-bold text-zinc-400">Download on the</p>
                       <p className="text-sm font-black">App Store</p>
                    </div>
                 </button>
                 <button className="bg-black text-white px-8 py-4 rounded-2xl flex items-center gap-3 hover:scale-105 transition-all">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 20.5v-17l14.5 8.5L3 20.5z"/></svg>
                    <div className="text-left">
                       <p className="text-[10px] uppercase font-bold text-zinc-400">Get it on</p>
                       <p className="text-sm font-black">Google Play</p>
                    </div>
                 </button>
              </div>
           </div>
           
           <div className="relative lg:w-1/2 flex justify-center">
              <div className="relative z-10 w-64 h-[500px] border-8 border-zinc-900 rounded-[3rem] bg-white overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.3)] transform rotate-6 lg:scale-110">
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-zinc-900 rounded-b-2xl" />
                 <div className="p-4 pt-10">
                    <div className="h-4 w-20 bg-zinc-100 rounded-full mb-4" />
                    <div className="h-6 w-32 bg-primary/20 rounded-full mb-8" />
                    <div className="grid grid-cols-2 gap-3">
                       <div className="h-32 bg-zinc-50 rounded-2xl" />
                       <div className="h-32 bg-zinc-50 rounded-2xl" />
                    </div>
                 </div>
              </div>
              <div className="absolute -bottom-10 lg:-right-10 w-48 h-48 bg-white/20 rounded-full blur-3xl animate-pulse" />
           </div>
        </div>
      </section>
    </div>
  );
}
