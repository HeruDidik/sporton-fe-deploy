import OrderConfirm from "../../components/order-status/order-confirm";
import OrderSubmited from "../../components/order-status/order-submited";
import { getTransactionById } from "@/app/services/transaction.services";
import OrderRejected from "../../components/order-status/order-rejected";
import { TPageProps } from "../../products/[id]/page";

const OrderStatus = async ({params}: TPageProps) => {
    const {id} = await params

    const transaction = await getTransactionById(id);


    return <main className="bg-gray-100 min-h-[80vh]">
                <div className="mx-auto max-w-5xl py-20">
                    <h1 className="font-bold text-4xl text-center mb-11">Order Status</h1>
                </div>
            {transaction.status === "pending" && <OrderSubmited /> }
            {transaction.status === "paid" &&  <OrderConfirm />}
            {transaction.status === "rejected" &&  <OrderRejected />}
            </main> 
}

export default OrderStatus;