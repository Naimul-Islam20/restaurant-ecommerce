import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-zinc-900 pt-24 pb-12 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-20" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px] -mr-48 -mt-48" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-8 mb-20">
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="text-3xl font-black tracking-tighter text-white font-outfit">
              RESTO<span className="text-primary italic">EATS</span>
            </Link>
            <p className="max-w-[280px] text-sm text-zinc-400 leading-relaxed font-medium">
              Elevating your dining experience with world-class flavors delivered directly to your sanctum. Freshness is our promise, taste is our religion.
            </p>
            <div className="flex gap-4 mt-2">
              {[
                { name: 'Instagram', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg> },
                { name: 'Facebook', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
                { name: 'Twitter', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg> }
              ].map(social => (
                <button key={social.name} className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300">
                  {social.icon}
                </button>
              ))}
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="mb-8 text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500">Navigation</h4>
            <ul className="flex flex-col gap-4 text-sm font-bold text-zinc-400">
              <li><Link href="/" className="hover:text-primary transition-colors flex items-center gap-2 group"><div className="h-1 w-0 bg-primary group-hover:w-2 transition-all" /> Home</Link></li>
              <li><Link href="/menu" className="hover:text-primary transition-colors flex items-center gap-2 group"><div className="h-1 w-0 bg-primary group-hover:w-2 transition-all" /> Discover Menu</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors flex items-center gap-2 group"><div className="h-1 w-0 bg-primary group-hover:w-2 transition-all" /> Our Story</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors flex items-center gap-2 group"><div className="h-1 w-0 bg-primary group-hover:w-2 transition-all" /> Support</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-8 text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500">Opening Hours</h4>
            <ul className="flex flex-col gap-4 text-sm font-bold text-zinc-400">
              <li className="flex justify-between items-center pb-2 border-b border-white/5">
                <span>Weekdays</span>
                <span className="text-zinc-500 text-xs">09:00 - 22:00</span>
              </li>
              <li className="flex justify-between items-center pb-2 border-b border-white/5">
                <span>Saturday</span>
                <span className="text-zinc-500 text-xs">10:00 - 23:00</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Sunday</span>
                <span className="text-primary text-xs">10:00 - 21:00</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-6">
            <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500">Stay Updated</h4>
            <p className="text-sm text-zinc-400 font-medium">Subscribe for exclusive chef recommendations and limited-time offers.</p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full h-14 rounded-2xl bg-white/5 border border-white/10 px-6 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-zinc-600"
              />
              <button className="absolute right-2 top-2 h-10 px-6 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">
            © {new Date().getFullYear()} <span className="text-zinc-300">RestoEats Gourmet</span>. Proudly Crafted for Excellence.
          </p>
          <div className="flex gap-8 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
