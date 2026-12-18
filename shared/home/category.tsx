
import Link from "next/link";
import CategoryCard from '../components/CategoryCard';
import { ArrowBigLeft, ArrowRight } from "lucide-react";

function Categories() {


    const categories = [
        {
            name: "Women",
            items: "Dresses · Tops · Denim · Sweaters",
            image: "/images/Women.png",
            href: "/women"
        },
        {
            name: "Men",
            items: "Jackets · Shirts · Jeans · Cargos",
            image: "/images/Men.png",
            href: "/men"
        },
        {
            name: "Kids",
            items: "Clothing Sets · Dresses · Footwear",
            image: "/images/Kids.png",
            href: "/kids"
        },
        {
            name: "Footwear",
            items: "Sneakers · Moccasins · Heeled Sandals",
            image: "/images/Footwear.png",
            href: "/footwear"
        },
    ];

    return (
        <section className=" px-5 py-14 lg:px-10 bg-background container">
            <div className="mb-8 flex items-end justify-between">
                <div>
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[3px] text-primary font-dmSans">
                        Explore by style
                    </p>

                    <h2 className="text-3xl font-normal sm:text-4xl font-playfair">
                        Shop by category
                    </h2>
                </div>

                <Link
                    href="/products"
                    className="border-b flex border-black pb-1 text-xs font-bold font-dmSans uppercase tracking-wider transition hover:text-primary hover:border-primary"
                >
                    View all <ArrowRight className="size-4"/>
                </Link>

            </div>
            <div className="grid grid-cols-2  gap-3 lg:grid-cols-4 lg:gap-4">
                {categories.map((c, index) => (
                    <CategoryCard
                        key={index}
                        category={c}
                    />
                ))}
            </div>
        </section>
    );
}

export default Categories
