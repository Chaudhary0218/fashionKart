import Link from "next/link";
import Productcard from "../components/productcard";
import { ArrowRight } from "lucide-react";

export const Arrival = () => {

 const products = [
  {
    id: 1,
    badge: "New",
    image: "/images/arrival (2).png",
    category: "Men / Clothing",
    name: "Personalised Custom Printed Pullover Hoodie",
    price: 749,
    orignalPrice: 999,
    discount: 25,
  },
  {
    id: 2,
    badge: "New",
    image: "/images/arrival (3).png",
    category: "Women / Clothing",
    name: "Fyre Rose Women's Floral A-Line Summer Dress",
    price: 519,
    orignalPrice: 999,
    discount: 48,
  },
  {
    id: 3,
    badge: "New",
    image: "/images/arrival (4).png",
    category: "Women / Clothing",
    name: "3D LOOKS Women's Black Mock-Neck Ribbed Top",
    price: 807,
    orignalPrice: 1199,
    discount: 32,
  },
  {
    id: 4,
    badge: "New",
    image: "/images/arrival (5).png",
    category: "Men / Clothing",
    name: "MFT Men's Slim Fit Mid-Wash Denim Jeans",
    price: 1485,
    orignalPrice: 2999,
    discount: 50,
  },
  {
    id: 5,
    badge: "New",
    image: "/images/arrival (6).png",
    category: "Kids / Clothing",
    name: "Googo Danga Boys Striped Clothing Set",
    price: 899,
    orignalPrice: 3000,
    discount: 70,
  },
  {
    id: 6,
    badge: "New",
    image: "/images/arrival (7).png",
    category: "Kids / Clothing",
    name: "MAX Boys White Printed Cotton T-Shirt",
    price: 467,
    orignalPrice: 599,
    discount: 18,
  },
  {
    id: 7,
    badge: "New",
    image: "/images/arrival (8).png",
    category: "Men / Footwear",
    name: "Liberty Leap7X ACTIVE-408 Football Shoes",
    price: 1614,
    orignalPrice: 2999,
    discount: 46,
  },
  {
    id: 8,
    badge: "New",
    image: "/images/arrival (1).png",
    category: "Women / Footwear",
    name: "Women's Slingback Mary Jane Heeled Sandals",
    price: 1187,
    orignalPrice: 1699,
    discount: 30,
  },
];

  return (
     <section className=" px-5 pb-20 lg:px-10 container">
            <div className="mb-8 flex items-end justify-between">
                <div>
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[3px] text-primary font-dmSans">
                      JUST LANDED
                    </p>

                    <h2 className="text-3xl font-normal sm:text-4xl font-playfair">
                        New arrivals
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
  )
}

