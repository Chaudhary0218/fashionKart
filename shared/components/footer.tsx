
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-header" >
            <div className="container sm:px-8 lg:px-10  ">
                <div className="grid grid-cols-2 gap-10 py-14 md:grid-cols-4 lg:gap-16">
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="text-2xl font-extrabold tracking-tight text-text-font">
                            Fashion<span className="text-primary">Kart.</span>
                        </Link>
                        <p className="mt-4 max-w-70 text-xs leading-6 text-secondary font-dmSans">
                            Fashion for every version of you. Discover your style
                            with our curated collection of everyday essentials.
                        </p>
                    </div>
                    <div>
                        <h3 className="mb-5 text-xs font-bold uppercase tracking-wide text-font font-dmSans">
                            Shop
                        </h3>

                        <ul className="space-y-4 text-[11px] font-dmSans text-secondary">
                            <li><Link href="/women" className="hover:text-black">Women</Link></li>
                            <li><Link href="/men" className="hover:text-black">Men</Link></li>
                            <li><Link href="/kids" className="hover:text-black">Kids</Link></li>
                            <li><Link href="/products" className="hover:text-black">All products</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-5 text-xs font-bold uppercase tracking-wide text-font font-dmSans">
                            Help
                        </h3>
                        <ul className="space-y-4 text-[11px] font-dmSans text-secondary">
                            <li><Link href="/contact" className="hover:text-black">Contact us</Link></li>
                            <li><Link href="/shipping" className="hover:text-black">Shipping information</Link></li>
                            <li><Link href="/returns" className="hover:text-black">Returns & exchanges</Link></li>
                            <li><Link href="/faqs" className="hover:text-black">FAQs</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-5 text-xs font-bold uppercase tracking-wide text-font font-dmSans">
                            Account
                        </h3>

                        <ul className="space-y-4 text-[11px] font-dmSans text-secondary">
                            <li><Link href="/account" className="hover:text-black">My account</Link></li>
                            <li><Link href="/wishlist" className="hover:text-black">Wishlist</Link></li>
                            <li><Link href="/cart" className="hover:text-black">Shopping bag</Link></li>
                            <li><Link href="/login" className="hover:text-black">Sign in</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="flex flex-col items-center justify-between gap-4 border-t border-[#e9e5e2] py-6 text-center text-[10px] font-dmSans text-secondary sm:flex-row sm:text-left">
                    <p>© 2026 FashionKart. All rights reserved.</p>
                    <p>Designed with style.</p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;

