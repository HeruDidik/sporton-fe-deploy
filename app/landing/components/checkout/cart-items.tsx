"use client";

import { CardList } from "../ui/card-popup";
import Image from "next/image";
import PriceFormatter from "@/app/utils/price-formater";
import Button from "../ui/button";
import { RiDeleteBin6Line } from "react-icons/ri";
import { PiCreditCardThin } from "react-icons/pi";
import CardWidthHeader from "../ui/card-width-header";
import { useRouter } from "next/dist/client/components/navigation";


const CartItems = () => {
    const {push} = useRouter();

    const totalPrice = CardList.reduce((total, card) => total + (card.price * card.qty), 0);
    const payment = () => {
        // Implement payment logic here
    }
    return (
        <CardWidthHeader title="Cart Items">
            <div className="overflow-auto max-h-75">
            {CardList.map((card, index) => (
                <div key={index} className="flex gap-3 p-4 border-b border-gray-200">
                    <div className="bg-primary-light aspect-square w-16 flex justify-center items-center">
                        <Image src={`/images/products/${card.imgUrl}`} width={63} height={63} alt={card.name} className="aspect-square h-16 object-contain"/>
                    </div>
                    <div className="self-center">
                        <div className="text-sm font-medium">{card.name}</div>
                        <div className="flex-3 font-medium text-xs">
                            <div>{card.qty}x</div>
                            <div className="text-primary">{PriceFormatter(card.price)}</div>
                        </div>
                    </div>
                <Button size="small" variant="ghost" className="w-7 h-7 p-0! self-center ml-auto"><RiDeleteBin6Line /></Button>
                    
                </div>
            ))}
            </div>
            <div className="border-t border-gray-200 p-4">
                <div className="flex justify-between font-semibold">
                    <div className="text-sm">Total</div>
                    <div className="text-primary text-xs">{PriceFormatter(totalPrice)}</div>
                </div>
                <div>
                    <Button variant="dark" className="w-full mt-4" onClick={() => push("/landing/payment")}><PiCreditCardThin size={22}/>Proceed to Payment</Button>
                </div>
            </div>
        </CardWidthHeader>
    );
};


export default CartItems;