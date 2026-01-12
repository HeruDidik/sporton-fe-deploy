import PaymentOptions from "@/app/(landing)/components/payment/payment-options";
import PaymentSteps from "../components/payment/payment-steps";

const Payment = () => {
    return (
        <div className="bg-gray-100 min-h-[80vh]">
            <div className="mx-auto max-w-5xl py-20">
                <h1 className="font-bold text-4xl text-center mb-11">Payment</h1>
                <div className="grid grid-cols-2 gap-14">
                    <PaymentOptions />
                    <PaymentSteps />
                </div>
            </div>
        </div>
    )
};


export default Payment;