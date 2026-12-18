"use client"
import Footer from '@/shared/components/footer'
import Header from '@/shared/components/Header'
import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useState } from "react";

const Page = () => {
  const initialCartItems = [
    {
        id: 1,
        image: "/images/Hoodie.png",
        name: "Personalised Custom Printed Pullover Hoodie",
        size: "M",
        quantity: 1,
        price: 749,
    },
    {
        id: 2,
        image: "/images/Oversized Hooded Sweatshirt.png",
        name: "Urbano Fashion Men's Oversized Hooded Sweatshirt",
        size: "M",
        quantity: 1,
        price: 691,
    },
];
  
    const [cartItems, setCartItems] = useState(initialCartItems);

    // Calculate subtotal
    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    // Remove product
   const removeItem = (id: number) => {
    setCartItems((prevItems) =>
        prevItems.filter((item) => item.id !== id)
    );
};
 
  return (
    <>
      <Header />
      <section className="container bg-background px-4 py-10 sm:px-8 lg:px-12">
        <div className="mb-8">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[3px] text-primary font-dmSans">
            YOUR SELECTION
          </p>

          <h2 className="text-4xl font-normal sm:text-5xl font-playfair">
            Shopping bag
          </h2>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-[1.875fr_1fr] gap-7 '>
          <div className='bg-header  p-5 '>
            {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <div className='flex py-5 gap-4' key={item.id}>
                <div className=' w-27.5   h-28' >
                  <img  src={item.image} alt={item.name}  className=' w-full h-full object-contain ' />
                </div>
                <div className='max-w-130 w-full'>
                  <h2 className='text-font text-[12px] font-bold font-dmSans'> {item.name}</h2>
                  <p className='text-secondary text-[10px] font-dmSans mt-2'>Size: {item.size} · Quantity: {item.quantity}</p>
                  <h2 className='text-font text-[12px] font-bold font-dmSans my-3'>₹{item.price}</h2>
                  <button onClick={() => removeItem(item.id)}>
                    <span className="text-primary text-[10px] font-dmSans">
                      REMOVE
                    </span>
                  </button>
                </div>
                <div className='max-w-7 w-full'>
                  <span className='text-font text-[12px] font-bold font-dmSans'>₹{item.price * item.quantity}</span>
                </div>
              </div>))):(
            <p className="py-10 text-center text-secondary text-sm">
              Your shopping bag is empty.
            </p>
                        )}
          </div>
          <div className='bg-header p-6 h-fit'>
            <h2 className='text-font text-[24px] font-playfair'>Order summary</h2>
            <div className='mt-6 mb-5 flex justify-between gap-2'>
              <p className='text-font text-[12px] font-dmSans'>Subtotal</p>
              <span className='text-font text-[12px] font-dmSans'>₹1,440</span>
            </div>
            <div className='mt-6 mb-5 flex justify-between gap-2'>
              <p className='text-font text-[12px] font-dmSans'>Shipping</p>
              <span className='text-font text-[12px] font-dmSans'>FREE</span>
            </div>
            <div className='pt-5 flex justify-between gap-2 border-t-2 border-input'>
              <p className='text-font text-[14px] font-bold font-dmSans'>Total</p>
              <span className='text-font text-[14px] font-bold font-dmSans'>₹1,440</span>
            </div>
            <Link href="/shop-all"
              className="mt-6 w-full flex bg-font px-6 py-3.5 text-[12px] justify-center font-bold font-dmSans uppercase tracking-widest text-background transition hover:outline-2 hover:bg-background hover:border-font hover:text-font ">
              PROCEED TO CHECKOUT <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}

export default Page
