"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [isCompleted, setIsCompleted] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    paymentMethod: "card",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    // In a real app, perform validation and API call here
    setIsCompleted(true);
    clearCart();
  };

  if (isCompleted) {
    return (
      <div className="container-custom py-32 flex flex-col items-center text-center gap-6">
        <div className="p-6 bg-green-100 text-green-600 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
        <h1 className="font-outfit text-4xl font-bold text-foreground">Order Confirmed!</h1>
        <p className="text-zinc-500 max-w-md">
          Thank you for your order, <span className="font-bold text-foreground">{formData.name}</span>. 
          Your delicious meal is now being prepared and will be with you shortly.
        </p>
        <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100 text-left w-full max-w-sm mt-8">
            <h3 className="font-bold mb-4">Summary</h3>
            <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-500">Order ID:</span>
                <span className="font-mono">#RE-{Math.floor(Math.random() * 100000)}</span>
            </div>
            <div className="flex justify-between text-sm mb-4">
                <span className="text-zinc-500">Delivery to:</span>
                <span>{formData.address}</span>
            </div>
            <div className="flex flex-col gap-3 mt-8">
                <Link 
                    href="/order-tracking"
                    className="block text-center w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform"
                >
                    Track Your Order
                </Link>
                <Link 
                    href="/invoice"
                    className="block text-center w-full py-4 bg-white border border-zinc-200 text-zinc-600 font-bold rounded-xl hover:bg-zinc-50 transition-colors"
                >
                    View Invoice
                </Link>
                <Link 
                    href="/"
                    className="block text-center w-full py-4 bg-zinc-100 text-foreground font-bold rounded-xl hover:bg-zinc-200 transition-colors"
                >
                    Back to Home
                </Link>
            </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0 && !isCompleted) {
    return (
        <div className="container-custom py-32 flex flex-col items-center text-center gap-6">
          <h1 className="font-outfit text-3xl font-bold">Your cart is empty</h1>
          <p className="text-zinc-500">You need to add some food before checking out.</p>
          <Link href="/menu" className="text-primary font-bold hover:underline">Go to Menu</Link>
        </div>
    );
  }

  return (
    <div className="container-custom py-20">
      <form onSubmit={handleConfirmOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Checkout Form */}
        <div className="lg:col-span-2 flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <h1 className="font-outfit text-4xl font-bold text-foreground">Checkout</h1>
            <p className="text-zinc-500">Please provide your details to complete your order.</p>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-10 border border-zinc-100 shadow-xl shadow-zinc-200/40 flex flex-col gap-10">
            {/* Personal Details */}
            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-bold font-outfit text-foreground flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-sm">1</span>
                Personal Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Full Name</label>
                  <input 
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe" 
                      className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Email Address</label>
                  <input 
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com" 
                      className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Phone Number</label>
                  <input 
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+880 1XXX XXXXXX" 
                    className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-bold font-outfit text-foreground flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-sm">2</span>
                Shipping Information
              </h2>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Delivery Address</label>
                  <input 
                    required
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="House No, Road No, Area" 
                    className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">City</label>
                    <input 
                        required
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Dhaka" 
                        className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">ZIP Code</label>
                    <input 
                        required
                        name="zip"
                        value={formData.zip}
                        onChange={handleInputChange}
                        placeholder="1200" 
                        className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-bold font-outfit text-foreground flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-sm">3</span>
                Payment Method
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {["card", "cash"].map((method) => (
                  <label 
                    key={method}
                    className={`p-6 border-2 rounded-2xl cursor-pointer flex flex-col gap-4 transition-all ${
                      formData.paymentMethod === method ? "border-primary bg-primary/5 shadow-md" : "border-zinc-100 hover:border-zinc-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${formData.paymentMethod === method ? "border-primary" : "border-zinc-300"}`}>
                        {formData.paymentMethod === method && <div className="h-2.5 w-2.5 rounded-full bg-primary" />}
                      </div>
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        value={method} 
                        checked={formData.paymentMethod === method}
                        onChange={handleInputChange}
                        className="hidden" 
                      />
                      {method === "card" ? (
                        <div className="flex gap-1">
                          <div className="h-5 w-8 bg-zinc-400 rounded-sm opacity-50" />
                          <div className="h-5 w-8 bg-zinc-300 rounded-sm opacity-50" />
                        </div>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-zinc-400"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>
                      )}
                    </div>
                    <span className="font-bold text-foreground capitalize">
                      {method === "card" ? "Credit / Debit Card" : "Cash on Delivery"}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <button 
              type="submit"
              className="mt-4 rounded-2xl bg-primary py-5 text-base font-bold text-white transition-all hover:bg-primary/90 hover:scale-[1.01] shadow-xl shadow-primary/20 active:scale-[0.99]"
            >
              Confirm and Pay ${cartTotal.toFixed(2)}
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="flex flex-col gap-8">
          <div className="bg-zinc-900 rounded-3xl p-8 text-white shadow-2xl sticky top-28">
            <h2 className="text-xl font-bold font-outfit mb-8 pb-4 border-b border-white/10">Order Summary</h2>
            <div className="flex flex-col gap-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-white/10">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex flex-col flex-grow text-sm">
                    <span className="font-medium text-white/90 line-clamp-1">{item.name}</span>
                    <span className="text-white/40 text-xs">{item.quantity} x ${item.price.toFixed(2)}</span>
                  </div>
                  <span className="text-sm font-bold text-primary border-b border-primary/20 transition-colors hover:border-primary">${(item.quantity * item.price).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-3">
              <div className="flex justify-between text-sm">
                <span className="text-white/50">Subtotal</span>
                <span className="font-bold">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/50">Delivery Fee</span>
                <span className="font-bold text-green-400">FREE</span>
              </div>
              <div className="flex justify-between text-xl font-bold mt-2 pt-4 border-t border-white/10">
                <span>Total</span>
                <span className="text-primary font-outfit">${cartTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
