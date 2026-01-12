import CartItems from "../components/checkout/cart-items";
import OrderInformation from "../components/checkout/order-information";


const Checkout = () => {
    return (
        <main className="bg-gray-100 min-h-[80vh]">
            <div className="mx-auto max-w-5xl py-20">
                <h1 className="font-bold text-4xl text-center mb-11">Checkout Now</h1>
                <div className="grid grid-cols-2 gap-14">
                        <OrderInformation />
                        <CartItems />
                </div>
            </div>
        </main>
    )
};


export default Checkout;