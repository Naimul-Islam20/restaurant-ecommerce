"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const trackingSteps = [
  { id: 1, name: "Order Placed", description: "We have received your order.", time: "10:30 AM", status: "completed" },
  { id: 2, name: "In the Kitchen", description: "Our chefs are preparing your delicious meal.", time: "10:35 AM", status: "current" },
  { id: 3, name: "Out for Delivery", description: "Your food is on its way to you.", time: "--:--", status: "pending" },
  { id: 4, name: "Delivered", description: "Enjoy your fresh and tasty meal!", time: "--:--", status: "pending" },
];

export default function OrderTracking() {
  const [progress, setProgress] = useState(35);
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    // Generate a quick random ID if not exists
    setOrderId("RE-" + Math.floor(100000 + Math.random() * 900000));
    
    // Simulate progress animation
    const interval = setInterval(() => {
        setProgress(prev => (prev < 45 ? prev + 0.1 : prev));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pb-20">
      <section className="bg-zinc-900 py-24">
        <div className="container-custom text-center">
            <h1 className="font-outfit text-5xl font-bold text-white mb-4">Track Your Order</h1>
            <p className="text-zinc-400 max-w-2xl mx-auto">
                Real-time updates on your delicious journey.
            </p>
        </div>
      </section>

      <section className="container-custom -mt-12 relative z-10">
        <div className="bg-white rounded-3xl shadow-xl shadow-zinc-200/50 border border-zinc-100 overflow-hidden">
            <div className="p-8 border-b border-zinc-100 flex flex-wrap justify-between items-center gap-6">
                <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Order ID</span>
                    <span className="text-xl font-bold font-mono">{orderId}</span>
                </div>
                <div className="flex flex-col gap-1 md:text-right">
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Estimated Delivery</span>
                    <span className="text-xl font-bold text-primary italic">In 25-30 Minutes</span>
                </div>
            </div>

            <div className="p-8 md:p-12">
                {/* Visual Progress Bar */}
                <div className="relative mb-20 px-4">
                    <div className="h-2 w-full bg-zinc-100 rounded-full relative overflow-hidden">
                        <div 
                            className="absolute top-0 left-0 h-full bg-primary transition-all duration-1000 ease-linear shadow-[0_0_15px_rgba(230,57,70,0.5)]"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                    <div className="flex justify-between mt-6">
                        {trackingSteps.map((step, idx) => (
                            <div key={step.id} className="flex flex-col items-center gap-4 flex-1">
                                <div className={`h-12 w-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                                    step.status === 'completed' ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/30' : 
                                    step.status === 'current' ? 'bg-white border-2 border-primary text-primary animate-pulse' : 'bg-white border border-zinc-200 text-zinc-300'
                                }`}>
                                    {step.id === 1 && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>}
                                    {step.id === 2 && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 13.87A4 4 0 0 1 7.41 6.13a5.42 5.42 0 0 1 9.18 0A4 4 0 0 1 18 13.87Z"/><path d="M10 22h4"/><path d="M12 18v4"/><path d="M12 7v4"/><circle cx="12" cy="12" r="1"/></svg>}
                                    {step.id === 3 && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M10 17h4V5H2v12h3"/><circle cx="7" cy="17" r="2"/><path d="M17 17h2a2 2 0 1 0 0-4h-5V8h4l3 3v7h-2"/><circle cx="17" cy="17" r="2"/></svg>}
                                    {step.id === 4 && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="18" height="10" x="3" y="11" rx="2"/><path d="M12 11V7a3 3 0 0 0-6 0v4"/><path d="M16 11V7a3 3 0 0 1 6 0v4"/><path d="M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6"/></svg>}
                                </div>
                                <div className="text-center hidden md:block">
                                    <p className={`font-bold text-sm ${step.status === 'pending' ? 'text-zinc-400' : 'text-foreground'}`}>{step.name}</p>
                                    <p className="text-[10px] text-zinc-400 font-bold uppercase">{step.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 bg-zinc-50/50 p-8 rounded-2xl border border-zinc-100">
                    <div className="flex flex-col gap-6">
                        <h3 className="font-outfit text-xl font-bold">Delivery Timeline</h3>
                        <div className="space-y-8 relative">
                            <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-zinc-100"></div>
                            {trackingSteps.map((step) => (
                                <div key={step.id} className="flex gap-8 relative z-10">
                                    <div className={`h-12 w-12 rounded-full flex-shrink-0 flex items-center justify-center border-4 border-zinc-50 ${
                                        step.status === 'completed' ? 'bg-primary text-white' : 
                                        step.status === 'current' ? 'bg-white border-primary text-primary' : 'bg-white border-zinc-100 text-zinc-300'
                                    }`}>
                                        {step.status === 'completed' ? (
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                                        ) : <div className="h-2 w-2 rounded-full bg-current"></div>}
                                    </div>
                                    <div className="flex flex-col">
                                        <div className="flex items-center gap-3">
                                            <h4 className={`font-bold ${step.status === 'pending' ? 'text-zinc-400' : 'text-foreground'}`}>{step.name}</h4>
                                            <span className="text-xs text-zinc-400 font-mono">{step.time}</span>
                                        </div>
                                        <p className="text-sm text-zinc-500 max-w-md mt-1">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-8">
                        <div className="bg-zinc-900 rounded-2xl p-8 text-white relative overflow-hidden group">
                           <div className="absolute top-0 right-0 p-4 opacity-10 flex flex-col items-end">
                                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                           </div>
                           <h3 className="font-outfit text-xl font-bold mb-6">Delivery Details</h3>
                           <div className="space-y-6">
                               <div className="flex items-start gap-4">
                                   <div className="p-2 bg-white/10 rounded-lg text-primary">
                                       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                                   </div>
                                   <div className="flex flex-col">
                                       <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Drop off Location</span>
                                       <span className="text-sm font-medium">456 Maple Avenue, Apt 4B, New York, NY</span>
                                   </div>
                               </div>
                               <div className="flex items-start gap-4">
                                   <div className="p-2 bg-white/10 rounded-lg text-primary">
                                       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M16 12l-4-4-4 4"/></svg>
                                   </div>
                                   <div className="flex flex-col">
                                       <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Instructions</span>
                                       <span className="text-sm font-medium">Leave at the front desk, thank you!</span>
                                   </div>
                               </div>
                           </div>
                           <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">JD</div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold">John Delivery</span>
                                        <span className="text-[10px] text-white/40 uppercase">Your Courier</span>
                                    </div>
                                </div>
                                <button className="p-3 bg-primary rounded-xl text-white shadow-lg hover:scale-105 transition-transform">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                                </button>
                           </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="p-8 bg-zinc-50 border-t border-zinc-100 text-center">
                <Link href="/" className="text-zinc-400 text-sm font-bold hover:text-primary transition-colors">
                   Need help? Contact our support team
                </Link>
            </div>
        </div>
      </section>
    </div>
  );
}
