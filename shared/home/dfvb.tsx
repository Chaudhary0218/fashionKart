
import Image from "next/image";
import { Heart, Moon, ShoppingCart, User } from "lucide-react";
import Link from "next/link";

export default function Banner() {

    return (
        <header className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-6 bg-white px-8 py-5">
            <div className="content-center">
                <Image src={"/images/FastionKart..png"} width={100} height={80} alt="FashionKart logo" />
            </div>
            <div>
                <input
                    type="search" placeholder="Search products" className="w-full rounded-md border border-gray-300 bg-[#F5F5F4] py-2 pl-4 pr-3 placeholder:text-gray-400 "
                />
            </div>
            <div>
                <p className="font-dmSans text-black">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Culpa modi perferendis officiis iste excepturi nam suscipit magnam voluptatibus minus itaque dicta, laboriosam cum, error provident. Impedit beatae esse quibusdam eos.</p>
            </div>
            <div className="flex gap-6 items-center text-[#191919]">
                <Link href="">
                    <Moon />
                </Link>
                <Link href="">
                    <Heart />
                </Link>
                <Link href="">
                    <ShoppingCart />
                </Link>
                <Link href="">
                    <User />
                </Link>
            </div>
        </header>
    );
}

import React from 'react'


// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useState } from "react";
// import { Heart, LayoutGrid, Menu, Moon, Search, ShoppingBag, User, House } from "lucide-react";
// import { DM_Sans, Playfair_Display } from "next/font/google";
// import CategoryCard from "../share/CategoryCard";

// const dmSans = DM_Sans({ subsets: ["latin"] });
// const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"] });

// /* ---------- Types & Data ---------- */
// interface Product {
//     id: number;
//     badge: "Trending" | "Bestseller" | "New";
//     image: string;
//     category: string;
//     name: string;
//     price: number;
// }

// const navLinks = ["Home", "Women", "Men", "Kids", "Categories", "Shop All"];
// const subLinks = ["New Arrivals", "Best Sellers", "Clothing", "Footwear", "Accessories", "Sale"];

// const categories = [
//     {
//         name: "Women",
//         items: "Dresses · Tops · Denim · Sweaters",
//         image: "/images/women.jpg",
//         href: "/women"
//     },
//     {
//         name: "Men",
//         items: "Jackets · Shirts · Jeans · Cargos",
//         image: "/images/men.jpg",
//         href: "/men"
//     },
//     {
//         name: "Kids",
//         items: "Clothing Sets · Dresses · Footwear",
//         image: "/images/kids.jpg",
//         href: "/kids"
//     },
//     {
//         name: "Footwear",
//         items: "Sneakers · Moccasins · Heeled Sandals",
//         image: "/images/footwear.jpg",
//         href: "/footwear"
//     },
// ];

// const products: Product[] = [
//     { id: 1, badge: "Trending", image: "/images/p1.jpg", category: "Women / Clothing", name: "Printed Tiered Maxi Skirt Set", price: 1499 },
//     { id: 2, badge: "Bestseller", image: "/images/p2.jpg", category: "Women / Clothing", name: "Leaf Print Puff Sleeve Dress", price: 1799 },
//     { id: 3, badge: "New", image: "/images/p3.jpg", category: "Men / Clothing", name: "Navy Pullover Hoodie", price: 1299 },
//     { id: 4, badge: "Trending", image: "/images/p4.jpg", category: "Women / Clothing", name: "Floral Wrap Midi Dress", price: 1599 },
// ];

// const slug = (s: string) =>
//     `/${s.toLowerCase().replace(/\s+/g, "-")}`;
// /* ---------- Components ---------- */
// function CountBadge({ n }: { n: number }) {
//     return (
//         <span className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#b5533c] text-[8px] text-white">
//             {n}
//         </span>
//     );
// }

// function Header() {
//     return (
//         <header className="sticky top-0 z-40 border-b border-black/5 bg-white">
//             <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 lg:px-10">
//                 <div className="flex items-center gap-3">
//                     <button className="lg:hidden" aria-label="Open menu"><Menu size={20} /></button>
//                     <Link href="/" className="text-lg font-bold tracking-tight">
//                         FastionKart<span className="text-[#b5533c]">.</span>
//                     </Link>
//                 </div>
//                 <nav className="hidden gap-7 text-xs font-medium lg:flex">
//                     {navLinks.map((l) => (
//                         <Link
//                             key={l}
//                             href={l === "Home" ? "/" : slug(l)}
//                             className="hover:text-[#b5533c]"
//                         >
//                             {l}
//                         </Link>
//                     ))}
//                 </nav>

//                 <div className="flex items-center gap-4">
//                     <label className="hidden items-center gap-2 rounded-md bg-black/5 px-3 py-2 text-xs text-black/50 lg:flex">
//                         <Search size={14} />
//                         <input type="search" placeholder="Search products..." className="w-32 bg-transparent outline-none placeholder:text-black/40" />
//                     </label>
//                     <button aria-label="Toggle theme"><Moon size={16} /></button>
//                     <button aria-label="Wishlist" className="relative"><Heart size={16} /><CountBadge n={0} /></button>
//                     <button aria-label="Cart" className="relative"><ShoppingBag size={16} /><CountBadge n={0} /></button>
//                     <button aria-label="Account" className="hidden lg:block"><User size={16} /></button>
//                 </div>
//             </div>

//             <nav className="hidden border-t border-black/5 lg:block">
//                 <ul className="mx-auto flex max-w-7xl justify-center gap-9 px-10 py-2.5 text-[10px] font-medium uppercase tracking-wider">
//                     {subLinks.map((l) => (
//                         <li key={l}>
//                             <Link href={slug(l)} className="hover:text-[#b5533c]">
//                                 {l}
//                             </Link>
//                         </li>
//                     ))}
//                 </ul>
//             </nav>
//         </header>
//     );
// }

// function HeroImage() {
//     return (
//         <div className="relative h-full w-full">
//             <Image src="/images/hero.jpg" alt="Woman in a blue coat in front of a cathedral" fill priority
//                 sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
//             <div className="absolute bottom-8 left-8 bg-white px-5 py-3 shadow-sm">
//                 <p className="text-[10px] font-bold uppercase tracking-wide">New Season / 2026</p>
//                 <p className="text-[9px] text-black/50">Find your everyday style</p>
//             </div>
//         </div>
//     );
// }

// function Hero() {
//     return (
//         <section className="bg-[#f0ece4] lg:grid lg:grid-cols-[1fr_1.05fr]">
//             <div className="flex flex-col justify-center px-6 py-14 lg:px-10 lg:py-0 xl:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
//                 <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b5533c]">The new season collection</p>
//                 <h1 className={`${playfair.className} text-5xl leading-[1.05] sm:text-6xl`}>
//                     Wear your <br /> own <em className="text-[#b5533c]">story.</em>
//                 </h1>
//                 <p className="mt-6 max-w-sm text-sm leading-relaxed text-black/60">
//                     Discover thoughtfully selected styles for every version of you. Fresh fits, timeless essentials and everyday favourites.
//                 </p>
//                 <Link href="/shop-all"
//                     className="mt-8 w-fit bg-[#1a1a1a] px-6 py-3.5 text-[10px] font-semibold uppercase tracking-widest text-white transition hover:bg-[#b5533c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5533c]">
//                     Explore collection →
//                 </Link>
//             </div>
//             <div className="relative hidden lg:block lg:min-h-[420px]"><HeroImage /></div>
//         </section>
//     );
// }


// function MobileNav() {
//     const items = [
//         { label: "Home", href: "/", I: House },
//         { label: "Categories", href: "/categories", I: LayoutGrid },
//         { label: "Wishlist", href: "/wishlist", I: Heart },
//         { label: "Bag", href: "/cart", I: ShoppingBag },
//         { label: "Account", href: "/account", I: User },
//     ];

//     return (
//         <div className="lg:hidden">
//             <nav
//                 className="grid grid-cols-5 border-y border-black/5 bg-white py-2"
//                 aria-label="Quick links"
//             >
//                 {items.map(({ label, href, I }) => (
//                     <Link
//                         key={label}
//                         href={href}
//                         className="flex flex-col items-center gap-1 text-[9px] text-black/60"
//                     >
//                         <I size={15} />
//                         {label}
//                     </Link>
//                 ))}
//             </nav>

//             <div className="relative aspect-[4/4.2]">
//                 <HeroImage />
//             </div>
//         </div>
//     );
// }
// function SectionHeading({ eyebrow, title, href, cta }: { eyebrow: string; title: string; href: string; cta: string }) {
//     return (
//         <div className="mb-6 flex items-end justify-between">
//             <div>
//                 <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#b5533c]">{eyebrow}</p>
//                 <h2 className={`${playfair.className} text-2xl sm:text-3xl`}>{title}</h2>
//             </div>
//             <Link href={href} className="border-b border-[#b5533c] pb-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#b5533c]">
//                 {cta} →
//             </Link>
//         </div>
//     );
// }

// function Categories() {
//     return (
//         <section className="mx-auto max-w-7xl px-5 py-14 lg:px-10">
//             <SectionHeading eyebrow="Explore by style" title="Shop by category" href="/categories" cta="View all" />
//             <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
//                 {categories.map((c) => (
//                     <CategoryCard
//                         category={c}
//                     />
//                 ))}
//             </div>
//         </section>
//     );
// }

// function ProductCard({ product }: { product: Product }) {
//     const [liked, setLiked] = useState(false);
//     return (
//         <article>
//             <div className="relative aspect-[4/5] overflow-hidden bg-white">
//                 <Image src={product.image} alt={product.name} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-contain p-3" />
//                 <span className="absolute left-3 top-3 text-[8px] font-semibold uppercase tracking-wide">{product.badge}</span>
//                 <button onClick={() => setLiked((v) => !v)} aria-pressed={liked}
//                     aria-label={liked ? "Remove from wishlist" : "Add to wishlist"} className="absolute right-3 top-3">
//                     <Heart size={14} className={liked ? "fill-[#b5533c] text-[#b5533c]" : ""} />
//                 </button>
//             </div>
//             <p className="mt-3 text-[9px] text-black/50">{product.category}</p>
//             <h3 className="mt-1 text-sm font-medium">{product.name}</h3>
//             <p className="mt-1 text-sm">₹{product.price.toLocaleString("en-IN")}</p>
//         </article>
//     );
// }

// function Trending() {
//     return (
//         <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-10">
//             <SectionHeading eyebrow="Handpicked for you" title="Trending right now" href="/shop-all" cta="Shop all" />
//             <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
//                 {products.map((p) => <ProductCard key={p.id} product={p} />)}
//             </div>
//         </section>
//     );
// }

// /* ---------- Page ---------- */
// export default function Home() {
//     return (
//         <div className={`${dmSans.className} min-h-screen bg-[#faf8f3] text-[#1a1a1a] antialiased`}>
//             <Header />
//             <main>
//                 <Hero />
//                 <MobileNav />
//                 <Categories />
//                 <Trending />
//             </main>
//         </div>
//     );
// }
