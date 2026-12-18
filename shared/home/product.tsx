
import Link from "next/link";
import Productcard from "../components/productcard";
import { ArrowRight } from "lucide-react";

const Product = () => {
    const products= [
      {
        id: 1,
        badge: "Trending",
        image: "/images/Women Dress.png",
        category: "Women / Clothing",
        name: "Women's Printed Maxi Dress",
        price: 749,
        orignalPrice: 2999,
        discount: 74,
    },
    {
        id: 2,
        badge: "Bestseller",
        image: "/images/Printed Maxi Dress.png",
        category: "Women / Clothing",
        name: "Modestouze Women's Floral Printed Maxi Dress",
        price: 612,
        orignalPrice: 1200,
        discount: 49,
    },
    {
        id: 3,
        badge: "New",
        image: "/images/Pullover Hoodie.png",
        category: "Men / Clothing",
        name: "Personalised Custom Printed Pullover Hoodie",
        price: 749,
        orignalPrice: 3000,
        discount: 75,
    },
    {
        id: 4,
        badge: "Trending",
        image: "/images/Western Ethnic Maxi Dress.png",
        category: "Women / Clothing",
        name: "KZULLY Women's Western Ethnic Maxi Dress",
        price: 389,
        orignalPrice: 999,
        discount: 61,
    },
    {
        id: 5,
        badge: "Bestseller",
        image: "/images/Oversized Hooded Sweatshirt.png",
        category: "Men / Clothing",
        name: "Urbano Fashion Men's Oversized Hooded Sweatshirt",
        price: 691,
        orignalPrice: 1599,
        discount: 57,
    },
    {
        id: 6,
        badge: "Premium",
        image: "/images/Formal Moccasins.png",
        category: "Men / Footwear",
        name: "Mochi Men's Leather Formal Moccasins",
        price: 1465,
        orignalPrice: 2999,
        discount: 51,
    },
    {
        id: 7,
        badge: "Popular",
        image: "/images/Football Shoes.png",
        category: "Men / Footwear",
        name: "Liberty LEAP7X ACTIVE-606 Football Shoes",
        price: 1502,
        orignalPrice: 3499,
        discount: 57,
    },
    {
        id: 8,
        badge: "Value Pick",
        image: "/images/Dungaree Set.png",
        category: "Kids / Clothing",
        name: "Cute Kids Printed Dungaree Set",
        price: 398,
        orignalPrice: 1999,
        discount: 80,
    },
];
    return (
        <section className=" px-5 pb-20 lg:px-10 container">
            <div className="mb-8 flex items-end justify-between">
                <div>
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[3px] text-primary font-dmSans">
                        HANDPICKED FOR YOU
                    </p>

                    <h2 className="text-3xl font-normal sm:text-4xl font-playfair">
                        Trending right now
                    </h2>
                </div>

                 <Link
                    href="/products"
                    className="border-b flex border-black pb-1 text-xs font-bold font-dmSans uppercase tracking-wider transition hover:text-primary hover:border-primary"
                >
                    View all <ArrowRight className="size-4"/>
                </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:grid-cols-4">
                {products.map((p) => (
                    <Productcard key={p.id} product={p} />
                ))}
            </div>

        </section>
    );
};

export default Product;

