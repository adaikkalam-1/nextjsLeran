import FeaturedProducts from "@/components/home/FeaturedProducts";
import HeroSection from "@/components/home/HeroSection";
import { getProducts } from "./lib/api/product";
import ProductList from "@/components/pages/ProductList";
const page = async () => {
  const product = await getProducts();
  return (
    <div className=" mx-auto grid grid-rows-1 gap-4 ">
      <HeroSection />
      <FeaturedProducts />
      <ProductList products={product} />
    </div>
  );
};

export default page;
