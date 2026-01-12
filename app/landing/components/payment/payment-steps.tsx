"use client";

import CardWidthHeader from "../ui/card-width-header";
import FileUpload from "../ui/file-uploud";
import Button from "../ui/button";
import PriceFormatter from "@/app/utils/price-formater";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { useRouter } from "next/dist/client/components/navigation";


const PaymentSteps = () => {
    const  { push } = useRouter();

    const goToOrderStatus = () => {
        push('/landing/order-status/order-submited');
    }

    return <CardWidthHeader title="Payment Steps">
        <div className="p-4">
            <ol className="list-decimal text-xs pl-2 flex flex-col gap-4 mb-5">
            <li>
                Transfer the total amount of <b>Rp. 1.035.000</b> to your preferred bank account listed under 'Payment Options' (BCA, Mandiri, or BTPN).
            </li>
            <li>
                After completing the transfer, <b>keep the payment receipt</b> or a screenshot of the transfer confirmation. This will be needed for the next step.
            </li>
            <li>
                Upload the payment receipt/screenshot using the{" "} <b>'Upload Receipt & Confirm'</b> button below to validate your transaction.
            </li>
        </ol>
        <FileUpload />
        </div>
        <div className="border-t border-gray-200 p-4">
                <div className="flex justify-between font-semibold">
                    <div className="text-sm">Total</div>
                    <div className="text-primary text-xs">{PriceFormatter(450000)}</div>
                </div>
                <div>
                    <Button variant="dark" className="w-full mt-4" onClick={goToOrderStatus}><IoMdCheckmarkCircleOutline size={22}/>Upload Receipt & Confirm</Button>
                </div>
            </div>
        </CardWidthHeader>

}
export default PaymentSteps;