"use client";

import { useState } from "react";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Reset form after 3 seconds
    setTimeout(() => {
        setSubmitted(false);
        setFormState({ name: "", email: "", subject: "", message: "" });
    }, 5000);
  };

  return (
    <div className="pb-20">
      <section className="bg-zinc-900 py-24">
        <div className="container-custom text-center">
            <h1 className="font-outfit text-5xl font-bold text-white mb-4">Get In Touch</h1>
            <p className="text-zinc-400 max-w-2xl mx-auto">
                Have a question, feedback, or just want to say hi? We'd love to hear from you.
            </p>
        </div>
      </section>

      <section className="container-custom -mt-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info Cards */}
            <div className="bg-white p-10 rounded-3xl shadow-xl shadow-zinc-200/50 border border-zinc-100 flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                    </div>
                    <h3 className="font-outfit text-xl font-bold">Our Location</h3>
                    <p className="text-zinc-500 text-sm">123 Culinary Ave, Food District, New York, NY 10001</p>
                </div>
                
                <div className="flex flex-col gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    </div>
                    <h3 className="font-outfit text-xl font-bold">Phone Number</h3>
                    <p className="text-zinc-500 text-sm">+1 (555) 123-4567<br/>+1 (555) 987-6543</p>
                </div>

                <div className="flex flex-col gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                    </div>
                    <h3 className="font-outfit text-xl font-bold">Email Address</h3>
                    <p className="text-zinc-500 text-sm">hello@restoeats.com<br/>support@restoeats.com</p>
                </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 bg-white p-10 rounded-3xl shadow-xl shadow-zinc-200/50 border border-zinc-100">
                {submitted ? (
                    <div className="h-full flex flex-col items-center justify-center text-center gap-6 py-12">
                        <div className="h-20 w-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center animate-bounce">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                        </div>
                        <h2 className="font-outfit text-3xl font-bold">Message Sent!</h2>
                        <p className="text-zinc-500 max-w-sm">We've received your message and will get back to you within 24 hours.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Full Name</label>
                                <input 
                                    required
                                    type="text" 
                                    value={formState.name}
                                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                                    placeholder="Enter your name" 
                                    className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Email Address</label>
                                <input 
                                    required
                                    type="email" 
                                    value={formState.email}
                                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                                    placeholder="your@email.com" 
                                    className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                                />
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Subject</label>
                            <input 
                                required
                                type="text" 
                                value={formState.subject}
                                onChange={(e) => setFormState({...formState, subject: e.target.value})}
                                placeholder="How can we help?" 
                                className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Message</label>
                            <textarea 
                                required
                                rows={6}
                                value={formState.message}
                                onChange={(e) => setFormState({...formState, message: e.target.value})}
                                placeholder="Tell us more about it..." 
                                className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium resize-none"
                            ></textarea>
                        </div>
                        <button 
                            type="submit"
                            className="w-full md:w-fit px-12 py-5 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                        >
                            Send Message
                        </button>
                    </form>
                )}
            </div>
        </div>
      </section>

      {/* Map Section placeholder */}
      <section className="container-custom py-24">
        <div className="h-[400px] w-full bg-zinc-100 rounded-3xl overflow-hidden relative border border-zinc-200">
            <div className="absolute inset-0 flex items-center justify-center bg-zinc-50">
                <div className="flex flex-col items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-300"><path d="M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0Z"/><path d="M12 2v20"/><path d="M2 12h20"/><path d="M12 12L2 12"/><path d="M12 12L12 2"/></svg>
                    <span className="text-zinc-400 font-medium">Interactive Map Placeholder</span>
                </div>
            </div>
            {/* Overlay pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="bg-primary p-3 rounded-full text-white shadow-xl animate-bounce">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg mt-2 font-bold text-sm whitespace-nowrap border border-zinc-100">RestoEats Main Kitchen</div>
            </div>
        </div>
      </section>
    </div>
  );
}
