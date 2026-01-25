import Image from "next/image";
import PriceFormatter from "@/app/utils/price-formater";
import Button from "./button";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaArrowRight } from "react-icons/fa";
import { useRouter } from "next/dist/client/components/navigation";
import { useCartStore } from "@/app/hooks/use-cart-store";
import { getImageUrl } from "@/app/lib/api";




const CardPopup = () => {


    const { push } = useRouter();
    const {items, removeItem} = useCartStore()

    const totalPrice = items.reduce((total, card) => total + (card.price * card.qty), 0);
    const handleCheckout = () => {
        push('/checkout');
    }
    return(
        <div className="absolute bg-white right-0 top-12 shadow-xl shadow-black/10 border border-gray-200 w-90 z-100">
            <div className="p-4 border-b border-gray-200 font-bold text-center">
                Shopping Cart
            </div>
            {items.length ? items.map((card, index) => (
                <div key={index} className="flex gap-3 p-4 border-b border-gray-200">
                    <div className="bg-primary-light aspect-square w-16 flex justify-center items-center">
                        <Image src={getImageUrl(card.imageUrl)} width={63} height={63} alt={card.name} className="aspect-square h-16 object-contain"/>
                    </div>
                    <div className="self-center">
                        <div className="text-sm font-medium">{card.name}</div>
                        <div className="flex-3 font-medium text-xs">
                            <div>{card.qty}x</div>
                            <div className="text-primary">{PriceFormatter(card.price)}</div>
                        </div>
                    </div>
                <Button size="small" variant="ghost" className="w-7 h-7 p-0! self-center ml-auto" onClick={() => removeItem(card._id)}><RiDeleteBin6Line /></Button>
                    
                </div>
            )):(
                <div className="text-center py-5 opacity-50">
                    Your Shopping Cart is Empty
                </div>
            )}

            <div className="border-t border-gray-200 p-4">
                <div className="flex justify-between font-semibold">
                    <div className="text-sm">Total</div>
                    <div className="text-primary text-xs">{PriceFormatter(totalPrice)}</div>
                </div>
                <div>
                    <Button variant="dark" size="small" className="w-full mt-4" onClick={handleCheckout}>Checkout Now<FaArrowRight size={14}/></Button>
                </div>
            </div>
        </div>
    )
};


export default CardPopup;