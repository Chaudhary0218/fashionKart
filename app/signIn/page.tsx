"use client"
import Footer from '@/shared/components/footer'
import Header from '@/shared/components/Header'
import { useState, type ChangeEvent, type FormEvent } from "react";

const Page = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(formData);
        alert("Profile saved successfully!");
    };
    return (
        <>
            <Header />
            <section className="max-w-104 w-full mx-auto my-12 bg-header p-10">
                <div className="mb-6">
                   <p className="mb-2 text-[10px] font-bold uppercase tracking-[3px] text-primary font-dmSans">
                        WELCOME BACK
                    </p>

                   <h2 className="text-4xl font-normal sm:text-5xl font-playfair">
                        Sign in.
                    </h2>
                    <p className="  text-sm font-normal leading-relaxed text-secondary font-dmSans mt-3">
                        Enter your details to access your account.
                    </p>
                </div>
                <form>
                    <div>
                        <label className="mb-2 block text-[10px] font-bold uppercase text-font">
                            Email Address
                        </label>
                        <input type="email" name="email" value={formData.email}
                            onChange={handleChange} placeholder="Your email"
                            className="w-full border border-border bg-input px-3 py-3 text-[10px] outline-none focus:border-gray-500"
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-[10px] font-bold uppercase text-font mt-5">
                            password
                        </label>
                        <input type="email" name="email" value={formData.password}
                            onChange={handleChange} placeholder="Your password"
                            className="w-full border border-border bg-input px-3 py-3 text-[10px] outline-none focus:border-gray-500"
                        />
                    </div>
                    <button
                        type="submit" className="mt-8 w-full bg-font px-6 py-3.5 text-[10px] font-semibold uppercase tracking-widest text-background transition hover:border-2 hover:bg-background hover:border-font hover:text-font">
                        SIGN IN →
                    </button>
                      <p className="  text-sm font-normal leading-relaxed text-secondary font-dmSans mt-6 text-center">
                        New to FastionKart? 
                        <span className='text-primary font-bold'>Create account</span>
                    </p>
                </form>
            </section>
            <Footer />
        </>
    )
}

export default Page
