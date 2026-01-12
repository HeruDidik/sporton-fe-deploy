import CardWidthHeader from "../ui/card-width-header";
import { PiCreditCardThin } from "react-icons/pi";

const paymentList = [
    {
        bank_name: "BCA",
        bank_number: "0123182312 ",
        acount_holder: "PT Sporton Indonesia",
    },
    {
        bank_name: "Mandiri",
        bank_number: "83923912013203123",
        acount_holder: "PT Sporton Indonesia",
    },
    {
        bank_name: "BTPN",
        bank_number: "5238218923",
        acount_holder: "PT Sporton Indonesia",
    }
];

const PaymentOptions = () => {
    return <CardWidthHeader title="Payment Options">
        {paymentList.map((payment, index) => (
                <div key={index} className="flex gap-5 p-5 border-b border-gray-200 items-center">
                    <div className="bg-blue-100 p-4 h text-blue-500 h-fit self-center">
                        <PiCreditCardThin size={24} />
                    </div>
                    <div className="self-center">
                        <div className="font-bold">
                            {payment.bank_name}
                        </div>
                        <div className="text-sm">
                            {payment.bank_number}
                        </div>
                        <div className="text-sm opacity-70">
                            {payment.acount_holder}
                        </div>
                    </div>
                    <div className="ml-auto bg-blue-50 text-xs text-gray-800 h-fit self-center px-2 py-1">Bank Transfer</div>
                </div>
        ))}
        </CardWidthHeader>

}
export default PaymentOptions;