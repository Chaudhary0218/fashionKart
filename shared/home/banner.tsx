import { ArrowRight } from "lucide-react";
import Link from "next/link";

const Banner = () => {
    return (
        <section className=" container pb-20 ">
            <div className="bg-dark_bg md:grid md:grid-cols-2">
                <div className="relative h-full w-full">
                    <img src={"/images/fashion shopping.png"} alt="Woman in a blue coat in front of a cathedral"
                        className="object-cover inset-0 h-full w-full " />
                </div>
                  <div className="flex flex-col justify-center px-6 py-10 md:py-20 lg:px-10 ">
                <p className=" text-[10px] font-bold uppercase tracking-[3px] font-dmSans text-primary">THE EVERYDAY EDIT</p>
                <h1 className="my-2 sm:my-4 md:my-6 text-[40px]  sm:text-5xl text-font font-playfair " >
                    Style that feels like you.
                    {/* Wear your <br /> own <em className="text-primary">story.</em> */}
                </h1>
                <p className=" max-w-sm text-xs font-normal leading-7 text-secondary font-dmSans  ">
                    Build a wardrobe that works beyond trends. Explore versatile pieces made for your everyday moments. 
                </p>
                <Link href="/shop-all"
                    className="mt-8 w-fit flex bg-font px-6 py-3.5 text-[12px] font-bold font-dmSans uppercase tracking-widest text-background transition hover:outline-2 hover:bg-background hover:border-font hover:text-font ">
                    DISCOVER THE EDIT <ArrowRight className="size-4"/>
                </Link>
            </div>
            </div>
        </section>
    )
}

export default Banner
