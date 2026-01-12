import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiPlus } from "react-icons/fi";
import Button from "../ui/button";
import PriceFormatter from "@/app/utils/price-formater";

const ProductList = [
    {
        name: "SportsOn Hyperfast Shoes",
        category: "Running",
        price: 400000,
        imgUrl: "/product-1.svg",
    },
    {
        name: "SportsOn Rockets Tennis",
        category: "Running",
        price: 400000,
        imgUrl: "/product-2.svg",
    },
    {
        name: "SportsOn Slowlivin",
        category: "Running",
        price: 400000,
        imgUrl: "/product-3.svg",
    },
    {
        name: "SportsOn HyperSoccer v2",
        category: "Running",
        price: 400000,
        imgUrl: "/product-4.svg",
    },
    {
        name: "SportsOn HyperSoccer v2",
        category: "Running",
        price: 400000,
        imgUrl: "/product-5.svg",
    },
    {
        name: "SportsOn Slowlivin",
        category: "Running",
        price: 400000,
        imgUrl: "/product-6.svg",
    },
    {
        name: "SportsOn Hyperfast Shoes",
        category: "Running",
        price: 400000,
        imgUrl: "/product-7.svg",
    },
    {
        name: "SportsOn Rockets Tennis",
        category: "Running",
        price: 400000,
        imgUrl: "/product-8.svg",
    }
]


const ProductSection = () => {
    return (
        <section id="product-section" className="container mx-auto font-bold text-[36px] italic text-center my-40">
            <h1><span className="text-secondary text-primary">OUR</span> PRODUCTS</h1>
            <div className="grid grid-cols-4 gap-5 mt-10">
                {ProductList.map((product, index) => (
                    <Link href={`/landing/products/${product.name}`}
                    key={index}
                    className="p-1.5 bg-white hover:drop-shadow-lg rounded-lg duration-300">
                        <div className="bg-primary-Light aspect-square w-full flex justify-center items-center bg-primary-light relative">
                            <Image 
                            src={`/images/products/${product.imgUrl}`}
                            width={298.5335998535156}
                            height={200.12808227539062}
                            alt={product.name}
                            className="aspect-square object-contain"
                            />
                            <Button className="w-10 h-10 p-2! absolute top-3 right-3 hover:drop-shadow-lg">
                                <FiPlus size={24} />
                            </Button>
                        </div>
                        <h3 className="font-medium text-lg mb-1.5 mr-30.25 mt-4">{product.name}</h3>
                        <div className="flex justify-between mb-6">
                            <div className="text-gray-400 text-[15px] font-light mt-2.5">{product.category}</div>
                            <div className="font-medium text-primary text-[18px] mt-1.25">{PriceFormatter(product.price)}</div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    )
};

export default ProductSection;