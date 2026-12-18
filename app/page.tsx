import Footer from "@/shared/components/footer";
import Header from "@/shared/components/Header";
import { Arrival } from "@/shared/home/arrival";
import Banner from "@/shared/home/banner";
import Categories from "@/shared/home/category";
import FinishingTouch from "@/shared/home/finishingTouch";
import Hero from "@/shared/home/hero";
import Product from "@/shared/home/product";
import Subscribe from "@/shared/home/subscribe";


export default function Home() {
  return (
    <>
      <Header />
      <Hero/>
      <Categories/>
      <Product/>
      <Banner/>
      <Arrival/>
      <FinishingTouch />
      <Subscribe/>
      <Footer/>
    </>
  );
}
