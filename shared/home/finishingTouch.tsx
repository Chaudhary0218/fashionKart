import Link from "next/link"


const FinishingTouch = () => {
    return (
        <section className=" px-5 pb-20 lg:px-10 container">
            <div className="mb-8 flex items-end justify-between">
                <div>
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary font-dmSans">
                        COMPLETE YOUR LOOK
                    </p>

                    <h2 className="text-3xl font-normal sm:text-4xl font-playfair">
                        The finishing touch
                    </h2>
                </div>

            </div>
            <div className="grid grid-cols-1  gap-3 md:grid-cols-2 md:gap-4">
                <Link href={`/footwear`} className="group relative h-100 w-full overflow-hidden" >
                    <img
                        src={"/images/Footwear.jpg"} alt={"footwear"} 
                        className="object-cover transition duration-500 group-hover:scale-105 absolute h-full w-full inset-0"
                    />

                    <img src="/images/container.png" alt="shadow" className="object-cover transition duration-500 group-hover:scale-105 absolute h-full w-full inset-0 " />

                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                        <p className="mt-1 text-[10px] font-bold tracking-[3px] text-white font-dmSans">
                            STEP INTO STYLE
                        </p>
                        <h3 className="text-4xl font-playfair" >
                            Footwear edit
                        </h3>
                        
                    </div>
                </Link>
                <Link href={`/assessories`} className="group relative h-100 w-full overflow-hidden" >
                    <img
                        src={"/images/Accessories.jpg"} alt={"Accessories"} 
                        className="object-cover transition duration-500 group-hover:scale-105 absolute h-full w-full inset-0"
                    />

                    <img src="/images/container.png" alt="shadow" className="object-cover transition duration-500 group-hover:scale-105 absolute h-full w-full inset-0 " />

                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                        <p className="mt-1 text-[10px] font-bold tracking-[3px] text-white font-dmSans">
                            DETAILS MATTER
                        </p>
                        <h3 className=" text-4xl font-playfair" >
                            Accessories
                        </h3>
                        
                    </div>
                </Link>
            </div>
        </section>
    )
}

export default FinishingTouch

