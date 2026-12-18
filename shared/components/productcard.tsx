
"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Product {
    id: number;
    badge: string
    image: string;
    category: string;
    name: string;
    price: number;
    orignalPrice: number;
    discount: number;
}

interface ProductcardProps {
    product: Product;
}

const Productcard = ({ product }: ProductcardProps) => {

    const [liked, setLiked] = useState(false);

    return (
        <Link href={`/products/${product.id}`} >
            <div className="relative aspect-4/5 overflow-hidden bg-white">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(min-width:1024px) 25vw, 50vw"
                    className="object-cover p-1"
                />

                <span className="absolute left-3 top-3 text-[9px] font-bold font-dmSans uppercase tracking-wide text-black  bg-white px-2 py-1  ">
                    {product.badge}
                </span>

                <button
                    onClick={() => setLiked(!liked)}
                    // aria-pressed={liked}
                    aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
                    className="absolute right-3 top-2.5 text-black bg-white p-2 rounded-full"
                >   
                    <Heart
                        size={14}
                        className={liked ? "fill-primary text-primary" : ""}
                    />
                </button>
            </div>

            <p className="mt-3 text-[10px] text-secondary font-dmSans">
                {product.category}
            </p>

            <h3 className="my-1 text-[12px] sm:text-sm font-medium sm:font-semibold text-font font-dmSans">
                {product.name}
            </h3>
            <div className="flex gap-1.5 items-end ">
                <p className=" text-xs font-dmSans font-bold text-font">
                    ₹{product.price}
                </p>
                <p className=" text-[10px] font-dmSans text-input_text ">
                    ₹{product.orignalPrice}
                </p>
                <p className=" text-[9px] font-dmSans text-[#4ADE80]">
                    {product.discount}% OFF
                </p>
            </div>

        </Link>
        
    );
};

export default Productcard;

