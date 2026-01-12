"use client";

import Button from "../ui/button";
import { MdOutlineShoppingCartCheckout } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";
import { FaAngleUp } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";
import { useState } from "react";
import { useRouter } from "next/dist/client/components/navigation";



function ProductActions() {
    const {push} = useRouter();
    const [qt, setQt] = useState(1);

    const checkout = () => {
        // Implement checkout logic here
    }

    return (
        <div className="flex gap-5">
            <div className="border border-gray-500 inline-flex w-fit min-w-20.5">
                <div className="aspect-square text-xl font-medium border-r border-gray-500 flex justify-center items-center">
                    <span>{qt}</span>
                </div>
                <div className="flex flex-col">
                    <button className="border-b border-gray-500 cursor-pointer h-1/2 aspect-square flex items-center justify-center" onClick={() => setQt(qt + 1)}><FaAngleUp /></button>
                    <button className="cursor-pointer h-1/2 aspect-square flex items-center justify-center" onClick={() => setQt(qt > 1 ? qt - 1 : qt)}><FaAngleDown /></button>
                </div>
            </div>
            <Button className="px-20 w-full">
                <MdOutlineShoppingCartCheckout size={24} />Add to Cart
            </Button>
            <Button variant="dark" className="px-20 w-full" onClick={() => push('/landing/checkout')}>
                Checkout Now<FaArrowRight size={24} />
            </Button>
        </div>
    );
}

export default ProductActions;