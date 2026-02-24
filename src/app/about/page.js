import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full overflow-hidden bg-zinc-900 flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop"
          alt="Restaurant Interior"
          fill
          className="object-cover opacity-40"
        />
        <div className="container-custom relative text-center">
          <h1 className="font-outfit text-5xl md:text-7xl font-bold text-white mb-6">Our Story</h1>
          <p className="max-w-2xl mx-auto text-xl text-zinc-300">
            A passion for authentic flavors and a commitment to excellence since 1995.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="container-custom py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop"
              alt="Chef cooking"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-8">
            <span className="text-primary font-bold uppercase tracking-widest text-sm">Since 1995</span>
            <h2 className="font-outfit text-4xl font-bold text-foreground">Crafting Culinary Excellence for Decades</h2>
            <p className="text-zinc-500 leading-relaxed text-lg">
              RestoEats started as a small family-owned kitchen in the heart of the city. Our mission was simple: 
              to serve honest, high-quality food that brings people together. Today, while we've grown, 
              our values remain the same.
            </p>
            <div className="grid grid-cols-2 gap-8 mt-4">
                <div className="flex flex-col gap-2">
                    <span className="text-4xl font-bold text-primary">25+</span>
                    <span className="text-sm text-zinc-400 font-bold uppercase tracking-wider">Years Experience</span>
                </div>
                <div className="flex flex-col gap-2">
                    <span className="text-4xl font-bold text-primary">50k+</span>
                    <span className="text-sm text-zinc-400 font-bold uppercase tracking-wider">Happy Customers</span>
                </div>
                <div className="flex flex-col gap-2">
                    <span className="text-4xl font-bold text-primary">120+</span>
                    <span className="text-sm text-zinc-400 font-bold uppercase tracking-wider">Master Chefs</span>
                </div>
                <div className="flex flex-col gap-2">
                    <span className="text-4xl font-bold text-primary">15+</span>
                    <span className="text-sm text-zinc-400 font-bold uppercase tracking-wider">Award Winning</span>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-zinc-50 py-24">
        <div className="container-custom">
            <div className="text-center mb-16 flex flex-col items-center gap-4">
                <h2 className="font-outfit text-4xl font-bold">Meet Our Master Chefs</h2>
                <div className="h-1 w-20 bg-primary rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { name: "Marco Rossi", role: "Executive Chef", img: "https://images.unsplash.com/photo-1583394838336-acd977730f90?q=80&w=1968&auto=format&fit=crop" },
                    { name: "Sarah Jenkins", role: "Pastry Chef", img: "https://images.unsplash.com/photo-1595273670150-db0a3d39074f?q=80&w=1974&auto=format&fit=crop" },
                    { name: "David Chen", role: "Head of Grills", img: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=2070&auto=format&fit=crop" }
                ].map((member) => (
                    <div key={member.name} className="group flex flex-col gap-6 items-center text-center">
                        <div className="relative h-80 w-full rounded-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.02] shadow-lg">
                            <Image src={member.img} alt={member.name} fill className="object-cover" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <h3 className="font-outfit text-xl font-bold">{member.name}</h3>
                            <span className="text-primary font-medium">{member.role}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>
      
      {/* CTA section */}
      <section className="container-custom py-24">
        <div className="bg-primary rounded-3xl p-12 md:p-20 text-center flex flex-col items-center gap-8 shadow-2xl shadow-primary/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-full w-1/3 bg-white/5 skew-x-12 translate-x-12"></div>
            <h2 className="font-outfit text-4xl md:text-5xl font-bold text-white relative">Ready to taste the excellence?</h2>
            <p className="text-white/80 max-w-xl relative">Join us for an unforgettable dining experience or order straight to your door.</p>
            <div className="flex gap-4 relative">
                <Link href="/menu" className="bg-white text-primary px-10 py-4 rounded-xl font-bold hover:bg-zinc-100 transition-colors shadow-xl">
                    Order Now
                </Link>
                <Link href="/contact" className="bg-primary border border-white/20 text-white px-10 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors">
                    Find Location
                </Link>
            </div>
        </div>
      </section>
    </div>
  );
}
