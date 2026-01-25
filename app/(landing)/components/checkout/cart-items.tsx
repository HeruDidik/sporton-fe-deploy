"use client";


import Image from "next/image";
import PriceFormatter from "@/app/utils/price-formater";
import Button from "../ui/button";
import { RiDeleteBin6Line } from "react-icons/ri";
import { PiCreditCardThin } from "react-icons/pi";
import CardWidthHeader from "../ui/card-width-header";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/app/hooks/use-cart-store";
import { getImageUrl } from "@/app/lib/api";

type TCartItems = {
  payment: () => void;
};

const CartItems = ({ payment }: TCartItems) => {
  const { items, removeItem } = useCartStore();
  const { push } = useRouter();

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );  

    return (
        <CardWidthHeader title="Cart Items">
            <div className="flex flex-col justify-between h-[calc(100%-70px)]">
                
            <div className="overflow-auto max-h-75">
            {items.map((item) => (
                <div key={item._id} className="flex gap-3 p-4 border-b border-gray-200">
                    <div className="bg-primary-light aspect-square w-16 flex justify-center items-center">
                        <Image src={getImageUrl(item.imageUrl)} width={63} height={63} alt={item.name} className="aspect-square h-16 object-contain"/>
                    </div>
                    <div className="self-center">
                        <div className="text-sm font-medium">{item.name}</div>
                        <div className="flex-3 font-medium text-xs">
                            <div>{item.qty}x</div>
                            <div className="text-primary">{PriceFormatter(item.price)}</div>
                        </div>
                    </div>
                <Button size="small" variant="ghost" className="w-7 h-7 p-0! self-center ml-auto"
                onClick={() => removeItem(item._id)}
                ><RiDeleteBin6Line /></Button>
                    
                </div>
            ))}
            </div>
            <div className="border-t border-gray-200 p-4">
                <div className="flex justify-between font-semibold">
                    <div className="text-sm">Total</div>
                    <div className="text-primary text-xs">{PriceFormatter(totalPrice)}</div>
                </div>
                <div>
                    <Button variant="dark" className="w-full mt-4" onClick={payment}><PiCreditCardThin size={22}/>Proceed to Payment</Button>
                </div>
            </div>
            </div>
        </CardWidthHeader>
    );
};


export default CartItems;