"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function InvoicePage() {
    // In a real app we'd fetch order data by ID
    // For this demo we'll use a mocked order state or just static data
    const [orderId, setOrderId] = useState("");
    const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    useEffect(() => {
        setOrderId("RE-" + Math.floor(100000 + Math.random() * 900000));
    }, []);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="bg-zinc-50 min-h-screen py-20 pb-40">
            <div className="container-custom">
                {/* Invoice Actions */}
                <div className="flex justify-between items-center mb-8 no-print">
                    <Link href="/" className="flex items-center gap-2 text-zinc-500 hover:text-primary transition-colors font-bold">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
                        Back to Shop
                    </Link>
                    <button 
                        onClick={handlePrint}
                        className="bg-primary text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform flex items-center gap-2"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>
                        Print Invoice
                    </button>
                </div>

                {/* Actual Invoice Body */}
                <div className="bg-white border border-zinc-200 shadow-2xl rounded-none md:rounded-3xl overflow-hidden print:shadow-none print:border-none print:m-0 max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="bg-zinc-900 p-12 text-white flex justify-between items-start">
                        <div className="flex flex-col gap-4">
                            <h1 className="text-3xl font-bold font-outfit tracking-tighter">RESTO<span className="text-primary">EATS</span></h1>
                            <div className="text-white/40 text-sm leading-6">
                                123 Culinary Avenue<br/>
                                Food District, NY 10001<br/>
                                +1 (555) 123-4567
                            </div>
                        </div>
                        <div className="text-right flex flex-col gap-1">
                            <span className="text-primary font-bold uppercase tracking-widest text-xs">Tax Invoice</span>
                            <span className="text-4xl font-bold font-outfit mt-2">INVOICE</span>
                        </div>
                    </div>

                    <div className="p-12">
                        {/* Summary Info */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Order Number</span>
                                <span className="font-bold text-zinc-700">{orderId}</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Issue Date</span>
                                <span className="font-bold text-zinc-700">{date}</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Due Date</span>
                                <span className="font-bold text-zinc-700">On Receipt</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Payment Status</span>
                                <span className="font-bold text-green-600">PAID</span>
                            </div>
                        </div>

                        {/* Bill To */}
                        <div className="mb-12">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2 block">Bill To</span>
                            <div className="font-bold text-xl text-zinc-900">John Doe</div>
                            <div className="text-zinc-500 text-sm mt-1 max-w-xs">
                                123 Customer St, Apartment 4B<br/>
                                New York City, NY 10012
                            </div>
                        </div>

                        {/* Items Table */}
                        <table className="w-full text-left mb-12">
                            <thead>
                                <tr className="border-b-2 border-zinc-100">
                                    <th className="py-4 text-xs font-bold uppercase tracking-widest text-zinc-400">Description</th>
                                    <th className="py-4 text-xs font-bold uppercase tracking-widest text-zinc-400 text-center">Qty</th>
                                    <th className="py-4 text-xs font-bold uppercase tracking-widest text-zinc-400 text-right">Price</th>
                                    <th className="py-4 text-xs font-bold uppercase tracking-widest text-zinc-400 text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-zinc-50">
                                    <td className="py-6 font-bold text-zinc-700">Grilled Chicken Burger</td>
                                    <td className="py-6 text-center text-zinc-500 font-medium">1</td>
                                    <td className="py-6 text-right text-zinc-500 font-medium">$9.50</td>
                                    <td className="py-6 text-right font-bold text-zinc-900">$9.50</td>
                                </tr>
                                <tr className="border-b border-zinc-50">
                                    <td className="py-6 font-bold text-zinc-700">Truffle Fries</td>
                                    <td className="py-6 text-center text-zinc-500 font-medium">2</td>
                                    <td className="py-6 text-right text-zinc-500 font-medium">$6.50</td>
                                    <td className="py-6 text-right font-bold text-zinc-900">$13.00</td>
                                </tr>
                                <tr className="border-b border-zinc-50">
                                    <td className="py-6 font-bold text-zinc-700">Berry Blast Smoothie</td>
                                    <td className="py-6 text-center text-zinc-500 font-medium">1</td>
                                    <td className="py-6 text-right text-zinc-500 font-medium">$5.99</td>
                                    <td className="py-6 text-right font-bold text-zinc-900">$5.99</td>
                                </tr>
                            </tbody>
                        </table>

                        {/* Totals */}
                        <div className="flex justify-end">
                            <div className="w-full max-w-xs flex flex-col gap-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400 font-medium">Subtotal</span>
                                    <span className="font-bold text-zinc-700">$28.49</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400 font-medium">Delivery</span>
                                    <span className="font-bold text-green-500">FREE</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400 font-medium">Tax (0%)</span>
                                    <span className="font-bold text-zinc-700">$0.00</span>
                                </div>
                                <div className="flex justify-between text-2xl font-bold py-6 border-t border-zinc-100 mt-2">
                                    <span className="text-foreground">Total</span>
                                    <span className="text-primary">$28.49</span>
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="mt-24 pt-12 border-t border-zinc-100 text-center">
                            <p className="text-zinc-400 text-xs font-medium">
                                Thank you for choosing RestoEats! Your support means the world to our kitchen.<br/>
                                If you have any questions regarding this invoice, please contact support@restoeats.com
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Custom Print Styles */}
            <style jsx global>{`
                @media print {
                    .no-print { display: none !important; }
                    body { background: white !important; }
                    .container-custom { max-width: 100% !important; width: 100% !important; padding: 0 !important; }
                }
            `}</style>
        </div>
    );
}
