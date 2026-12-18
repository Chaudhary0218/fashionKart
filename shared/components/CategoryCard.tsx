
import Image from "next/image";
import Link from "next/link";
import { Playfair_Display } from "next/font/google";


interface Category {
    name: string;
    href: string;
    image: string;
    items: string;
}

interface CategoryCardProps {
    category: Category;
}

const CategoryCard = ({ category }: CategoryCardProps) => {
    return (
        <Link
            href={category.href}
            className="group relative h-70 sm:h-80 w-full overflow-hidden   "
        >
            <Image
                src={category.image} alt={category.name} fill
                className="object-cover transition duration-500 group-hover:scale-105"
            />
            <img src="/images/container.png" alt="shadow" className="object-cover transition duration-500 group-hover:scale-105 absolute h-full w-full inset-0 " />

            {/* <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" /> */}

            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <h3 className=" text-xl lg:text-3xl font-playfair" >
                    {category.name}
                </h3>
                <p className="mt-1 text-[10px] text-white/80 font-dmSans">
                    {category.items}
                </p>
            </div>
        </Link>
    );
};

export default CategoryCard;