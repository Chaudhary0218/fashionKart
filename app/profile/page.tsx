"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Footer from '@/shared/components/footer'
import Header from '@/shared/components/Header'
import React from 'react'

const Page = () => {
    const [activeTab, setActiveTab] = useState("Personal information");

    const menuItems = [
        "Personal information",
        "My orders",
        "My wishlist",
        "Sign in / Sign out",
    ];
      const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        city: "",
    });
       const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
      const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(formData);
        alert("Profile saved successfully!");
    };

    return (
        <>
            <Header />
            <section className="container mx-auto my-12 px-5">
                <div className="mb-6">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[3px] text-primary font-dmSans">
                        YOUR ACCOUNT
                    </p>

                   <h2 className="text-4xl font-normal sm:text-5xl font-playfair">
                        My profile
                    </h2>
                </div>
                <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[176px_1fr]">

                    <aside className="border border-border bg-header px-4 py-3">
                        {menuItems.map((item) => (
                            <button
                                key={item}
                                onClick={() => setActiveTab(item)}
                                className={`w-full border-b border-border py-3 text-left text-[11px] font-dmSans transition-colors last:border-b-0 ${activeTab === item
                                        ? "font-semibold text-font"
                                        : "text-input_text hover:text-primary"
                                    }`}
                            >
                                {item}
                            </button>
                        ))}

                    </aside>

                    <div className="min-h-70 border border-border bg-header p-5 sm:p-7 lg:p-8">
                        {/* {activeTab === "Personal information" && ( */}
                            <>
                                <h2 className="mb-5 font-playfair text-2xl text-font">
                                    Personal information
                                </h2>
                                <form onSubmit={handleSubmit}>
                                    <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                                        <div>
                                            <label className="mb-2 block text-[10px] font-dmSans font-bold uppercase text-font">
                                                Full Name
                                            </label>
                                            <input
                                                type="text" name="name" value={formData.name}
                                                onChange={handleChange}placeholder="Your name"
                                                className="w-full border border-border bg-input px-3 py-3 text-[12px] font-dmSans outline-none focus:border-gray-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="mb-2 block text-[10px] font-dmSans font-bold uppercase text-font">
                                                Email Address
                                            </label>
                                            <input type="email" name="email" value={formData.email}
                                                onChange={handleChange} placeholder="Your email"
                                                className="w-full border border-border bg-input px-3 py-3 text-[12px] font-dmSans outline-none focus:border-gray-500"
                                            />
                                        </div>
                                        <div >
                                            <label className="mb-2 block text-[10px] font-dmSans font-bold uppercase text-font">
                                                Phone Number
                                            </label>

                                            <input type="tel" name="phone" value={formData.phone}
                                                onChange={handleChange} placeholder="Your phone number"
                                                className="w-full border border-border bg-input px-3 py-3 text-[12px] font-dmSans outline-none focus:border-gray-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="mb-2 block text-[10px] font-dmSans font-bold uppercase text-font">
                                                City
                                            </label>

                                            <input
                                                type="text" name="city" value={formData.city}
                                                onChange={handleChange} placeholder="Your city"
                                                className="w-full border border-border bg-input px-3 py-3 text-[12px] font-dmSans outline-none focus:border-gray-500"
                                            />
                                        </div>
                                    </div>
                                    <button
                                        type="submit" className="mt-7 w-fit bg-font px-6 py-3.5 text-[12px] font-dmSans font-semibold uppercase tracking-widest text-background transition hover:border-2 hover:bg-background hover:border-font hover:text-font focus-visible:outline-2 focus-visible:outline-offset-2 ">
                                        SAVE CHANGES
                                    </button>
                                </form>
                            </>
                    </div>
                </div>
            </section>          
            <Footer />
        </>
    )
}

export default Page
