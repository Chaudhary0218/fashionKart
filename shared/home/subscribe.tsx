import { ArrowRight } from 'lucide-react'
import React from 'react'

const Subscribe = () => {
    return (
        <div className="bg-dark_bg flex flex-col items-center justify-center py-16 px-4 text-center">
                  <p className="mb-3 text-[10px] font-bold uppercase tracking-[3px] text-primary font-dmSans">
                STAY IN THE LOOP
            </p>
            <h2 className=" font-normal text-4xl font-playfair">
                Good style, delivered.
            </h2>
            <p className="mt-3  text-xs font-normal leading-relaxed text-secondary font-dmSans ">
                Sign up for new arrivals, style inspiration and exclusive offers.
            </p>
            <form className=' w-full max-w-md '>
            <label  className="mt-7 flex flex-row" >
                <input type="email" placeholder="Enter your email address" className="h-12.5 min-w-0 flex-1 bg-background px-4 outline-none placeholder:text-input_text placeholder:text-[12px]" />
                 <button type="submit"
                    className=" w-fit flex bg-font px-5 py-4 text-[12px] font-bold uppercase  text-background transition hover:outline-2 hover:bg-background hover:border-font hover:text-font focus-visible:outline-2 focus-visible:outline-offset-2 ">
                    SUBSCRIBE <ArrowRight className="size-4"/>
                </button>
            </label>
            </form>
        </div>
    )
}

export default Subscribe
