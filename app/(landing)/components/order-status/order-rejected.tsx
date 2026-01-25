"use client";


import { FaExclamationCircle } from "react-icons/fa";


const OrderRejected = () => {
    const reloadOrderStatus = () => {
        window.location.reload();
    }
    return (
        <div className="bg-white w-160.25 p-16 flex flex-col justify-center items-center mx-auto">
            <div className="w-20 h-20 bg-primary-light rounded-full mx-auto p-3 flex justify-center items-center text-primary mb-5">
                <FaExclamationCircle size={40}/>
            </div>
            <h2 className="text-2xl font-semibold mb-2">Order Rejected !!</h2>
            <p className="text-center mb-8">Sorry Your Order is Rejected</p>            
        </div>
        
    )
};




export default OrderRejected;