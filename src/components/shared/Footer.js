import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link href="/" className="text-2xl font-bold tracking-tight text-primary">
              RESTO<span className="text-foreground">EATS</span>
            </Link>
            <p className="max-w-[200px] text-sm text-zinc-500 leading-relaxed">
              Serving the best food in town with the freshest ingredients and fastest delivery.
            </p>
          </div>
          
          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-wider text-foreground">Navigation</h4>
            <ul className="flex flex-col gap-3 text-sm text-zinc-500">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/menu" className="hover:text-primary transition-colors">Menu</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-wider text-foreground">Opening Hours</h4>
            <ul className="flex flex-col gap-3 text-sm text-zinc-500">
              <li>Monday - Friday: 9:00 - 22:00</li>
              <li>Saturday: 10:00 - 23:00</li>
              <li>Sunday: 10:00 - 21:00</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-wider text-foreground">Newsletter</h4>
            <p className="mb-4 text-sm text-zinc-500">Subscribe for weekly deals and updates.</p>
            <form className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="rounded-lg border border-zinc-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="mt-16 border-t border-zinc-100 pt-8 text-center text-sm text-zinc-400">
          <p>© {new Date().getFullYear()} RestoEats. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
