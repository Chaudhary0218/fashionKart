import { ArrowRight } from "lucide-react";
import Link from "next/link";
// import Image from "next/image";

const Hero = () => {
    return (
        <section className="bg-dark_bg grid grid-cols-1 grid-rows-2 md:grid-cols-2 md:grid-rows-1 ">
            <div className="flex flex-col justify-center px-6 py-30 lg:px-10 ">
                <p className="mb-6 text-[11px] font-bold font-dmSans uppercase tracking-[0.2em] text-primary">The new season collection</p>
                <h1 className="text-5xl  sm:text-[72px] text-font font-playfair " >
                    Wear your <br /> own <em className="text-primary">story.</em>
                </h1>
                <p className="mt-6 max-w-sm text-sm font-normal leading-relaxed text-secondary font-dmSans ">
                    Discover thoughtfully selected styles for every version of you. Fresh fits, timeless essentials and everyday favourites.
                </p>
                <Link href="/shop-all"
                    className="mt-8 w-fit flex bg-font px-6 py-3.5 text-[12px] font-bold font-dmSans uppercase tracking-widest text-background transition hover:outline-2 hover:bg-background hover:border-font hover:text-font ">
                    Explore collection <ArrowRight className="size-4"/>
                </Link>
            </div>
            {/* <div className="relative hidden lg:block lg:min-h-[420px]"><HeroImage /></div> */}
            <div className="relative h-full w-full overflow-hidden">
                <img src="/images/hero.jpg" alt="Woman in a blue coat in front of a cathedral" className="object-cover absolute inset-0 h-full w-full " />
                <div className="absolute bottom-8 left-8 bg-white px-5 py-3 shadow-sm">
                    <p className="text-[12px] font-bold uppercase tracking-wide text-black font-dmSans">New Season / 2026</p>
                    <p className="text-[10px] text-secondary font-dmSans">Find your everyday style</p>
                </div>
            </div>
        </section>
    )
}


export default Hero
