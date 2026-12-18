
"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Minus, Plus, Check } from "lucide-react";
import Header from "@/shared/components/Header";
import Footer from "@/shared/components/footer";

const sizes = ["XS", "S", "M", "L", "XL"];

export default function ProductDetails() {
    const [selectedSize, setSelectedSize] = useState("M");
    const [quantity, setQuantity] = useState(1);
    const [liked, setLiked] = useState(false);

    return (
        <>
        <Header/>
        <main className="container px-4 py-5 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-6xl">
                <div className="mb-5 text-[11px] text-gray-500">
                    Home / Shop / Product details
                </div>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
                    <div className="relative flex min-h-100 flex-col  sm:min-h-125 lg:min-h-135 ">
                        <div className="relative flex-1 bg-white">
                            <img
                                src="/images/mochi.jpg"
                                alt="Mochi Men's Leather Formal Moccasins"
                                className="object-contain p-5 sm:p-8"
                            />
                        </div>
                    </div>
                    <div className="flex flex-col pt-2 sm:pt-5">
                        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
                            Premium / Men
                        </p>

                        <h1 className="max-w-lg font-serif text-3xl leading-tight text-font sm:text-4xl">
                            Mochi Men's Leather Formal Moccasins
                        </h1>

                        <div className="mt-4 flex flex-wrap items-center gap-3">
                            <span className="text-lg font-bold text-secondary">
                                ₹1,465
                            </span>

                            <span className="text-sm text-input_text line-through">
                                ₹2,990
                            </span>

                            <span className="text-xs font-medium text-green-700">
                                51% OFF
                            </span>
                        </div>

                        <p className="mt-5 text-xs leading-6 text-secondary">
                            Mochi Men's Vamp Detail Stylish Leather Formal Moccasin
                        </p>

                        <div className="mt-6">
                            <p className="mb-3 text-[10px] font-bold uppercase tracking-wide">
                                Select Size
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`flex h-10 w-10 items-center justify-center border text-xs transition ${
                                            selectedSize === size
                                                ? "border-border bg-foreground text-background"
                                                : "border-border bg-transparent text-font hover:border-font"
                                        }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="mt-6">
                            <p className="mb-3 text-[10px] font-bold uppercase tracking-wide">
                                Quantity
                            </p>

                        </div>

                     
                        <div className="mt-6 flex gap-2">
                            <button className="flex h-12 flex-1 items-center justify-center bg-foreground text-[11px] font-medium uppercase text-background transition hover:bg-[#333]">
                                Add to Bag
                            </button>

                            <button
                                onClick={() => setLiked(!liked)}
                                aria-label="Add to wishlist"
                                className="flex h-12 w-12 shrink-0 items-center justify-center border border-gray-300 transition hover:border-black"
                            >
                                <Heart
                                    size={17}
                                    fill={liked ? "currentColor" : "none"}
                                    className={liked ? "text-red-500" : "text-font"}
                                />
                            </button>
                        </div>

                
                        <div className="mt-5 space-y-3 border-t border-gray-200 pt-5 text-[11px] text-gray-500">
                            <p className="flex items-center gap-2">
                                <Check size={12} /> Secure checkout
                            </p>

                            <p className="flex items-center gap-2">
                                <Check size={12} /> Easy returns
                            </p>

                            <p className="flex items-center gap-2">
                                <Check size={12} /> Quality essentials
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </main>
        <Footer/>
        </>
    );
}
