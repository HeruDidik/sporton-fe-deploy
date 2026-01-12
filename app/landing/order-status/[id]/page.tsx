"use client";

import { useState } from "react";
import OrderConfirm from "../../components/order-status/order-confirm";
import OrderSubmited from "../../components/order-status/order-submited";

const OrderStatusPage = () => {
    const [isConfirmed, setIsConfirmed] = useState(true);
    return <main className="bg-gray-100 min-h-[80vh]">
            <div className="mx-auto max-w-5xl py-20">
                <h1 className="font-bold text-4xl text-center mb-11">Order Status</h1>
                
            </div>
            {isConfirmed ? <OrderConfirm /> : <OrderSubmited />}
        </main>
}

export default OrderStatusPage;