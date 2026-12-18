
"use client"

import { Heart, Menu, Moon, Search, ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import { useTheme } from "../context/ThemeContext";


const Header = () => {
  const { toggleTheme } = useTheme()


  const navLinks = [
  { name: "Home", href: "/" },
  { name: "Women", href: "/women" },
  { name: "Men", href: "/men" },
  { name: "Kids", href: "/kids" },
  { name: "Categories", href: "/categories" },
  { name: "Shop All", href: "/products" },
];

const subLinks = [
  { name: "New Arrivals", href: "/arrivals" },
  { name: "Best Sellers", href: "/best-sellers" },
  { name: "Clothing", href: "/clothing" },
  { name: "Footwear", href: "/footwear" },
  { name: "Accessories", href: "/accessories" },
  { name: "Sale", href: "/sale" },
];


  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-header ">
      <div className="container flex h-14  items-center justify-between  lg:px-10">
        <div className="flex items-center gap-3">
          <button className="lg:hidden" aria-label="Open menu">
            <Menu size={20} />
          </button>
          <Link href="/" className="text-lg font-bold tracking-tight text-font">
            Fashion<span className="text-primary">Kart.</span>
          </Link>
        </div>

        <nav className="hidden gap-7 text-xs font-semibold lg:flex text-font font-dmSans">
          {navLinks.map((l) => (
            <Link
              key={l.name}
              href={l.href}
              className="hover:text-primary"
            >
              {l.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-font ">
          <label className="hidden items-center gap-2 rounded-md bg-input px-3 py-2 text-xs text-black/50 lg:flex">
            <Search size={14} className="text-secondary" />
            <input type="search" placeholder="Search products..." className="w-32 bg-input outline-none placeholder:text-input_text" />
          </label>

          <button aria-label="Toggle theme" onClick={toggleTheme} ><Moon size={16} /></button>


          <button aria-label="Wishlist" className="relative"><Link href="/wishlist"><Heart size={16} /></Link></button>
          <button aria-label="Cart" className="relative"><Link href="/cart"><ShoppingBag size={16} /></Link></button>
          <button aria-label="Account" className="hidden lg:block"><Link href="/profile"><User size={16} /></Link></button>
        </div>
      </div>
      <nav className="hidden border-t border-black/5 lg:block text-font container">
        <ul className="flex justify-center gap-9 px-10 py-2.5 text-[10px] font-semibold font-dmSans uppercase tracking-wider">
          {subLinks.map((l) => (
            <li key={l.name}>
              <Link
                href={l.href}
                className="hover:text-primary"
              >
                {l.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;

