import HeroSection from "./components/Home/hero";
import CategorySection from "./components/Home/categories";
import ProductSection from "./components/Home/product";
import { getAllCategories } from "../services/category.service";
import { getAllProducts } from "../services/product.service";

export default async function Home() {
  const [categories, products] = await Promise.all([
    getAllCategories(),
    getAllProducts(),
  ]);
   return (
    <main>
      <HeroSection />
      <CategorySection categories={categories} />
      <ProductSection products={products} />
    </main>
   );
}
