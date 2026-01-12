import CardWidthHeader from "../ui/card-width-header";

const OrderInformation = () => {
    return (
        <CardWidthHeader title="Order Information">
            <div className="py-5">
                <div className="input-group">
                    <label htmlFor="full_name" className="block mb-2 ml-3 font-medium text-sm">Full Name</label>
                    <input type="text" placeholder="Type your full name" id="full_name"/>
                </div>
                <div className="input-group">
                    <label htmlFor="contact" className="block mb-2 ml-3 font-medium text-sm">Whatsapp Number</label>
                    <input type="number" placeholder="+62xxxx" id="contact"/>
                </div>
                <div className="input-group">
                    <label htmlFor="shipping_address" className="block mb-2 ml-3 font-medium text-sm">Shipping Address</label>
                    <textarea placeholder="Example Street, 18, West Jakarta, Indonesia, 66521" id="shipping_address" rows={8}/>
                </div>
            </div>
        </CardWidthHeader>  
    )
}



export default OrderInformation;