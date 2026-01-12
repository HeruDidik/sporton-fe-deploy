import Image from "next/image";
import ProductActions from "../../components/products-detail/product-actions";
import PriceFormatter from "@/app/utils/price-formater";




const ProductDetail = () => {
    return (
        <main className="container mx-auto py-40 flex gap-12">
            <div className="bg-primary-light aspect-square min-w-140 flex justify-center items-center">
                <Image 
                src="/images/products/product-4.svg"
                alt="Product Detail"
                width={550}
                height={550}
                className="aspect-square object-contain w-full"
                />
            </div>
            <div className="w-full py-7">
                <h1 className="font-bold text-5xl mb-6">SportsOn HyperSoccer v2</h1>
                <div className="bg-primary-light rounded-full text-primary py-2 px-6 w-fit mb-5">
                    Football
                </div>
                <p className="leading-loose mt-6 mb-8">
                    The SportsOn HyperSoccer v2 is engineered for the player who demands precision, power, and unrivaled speed on the pitch. Featuring a striking, two-toned black and white design with deep crimson accents, these cleats do just perform—they make a statement. Experience the future of football footwear with enhanced fit and cutting-edge traction.
                </p>
                <div className="text-primary text-[38px] font-semibold mb-12">
                    {PriceFormatter(450000)}
                </div>
                <ProductActions />
            </div>
        </main>
    );
}

export default ProductDetail;