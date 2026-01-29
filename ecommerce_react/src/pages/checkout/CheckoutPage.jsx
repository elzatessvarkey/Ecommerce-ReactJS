import axios from 'axios';
import { useState, useEffect } from 'react';
import './CheckoutPage.css'
import { CheckoutHeader } from './CheckoutHeader'
import { OrderSummary } from './OrderSummary.jsx';
import { PaymentSummary } from './PaymentSummary';

export function CheckoutPage({ cart }) {

    const [deliveryOptions, setDeliveryOptions] = useState([]); 
    const [paymentSummary, setPaymentSummary] = useState(null);

    useEffect(() => {
        const fetchCheckoutData = async () => {
            try {
                let response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
                setDeliveryOptions(response.data.data);

                response = await axios.get('/api/payment-summary');
                setPaymentSummary(response.data.data);
            } catch (error) {
                console.error('Error fetching checkout data:', error);
            }
        };
        fetchCheckoutData();
    }, []);

    return(
    <>
        <title>Checkout</title>
        <link rel="icon" type="image/svg+xml" href="/cart-favicon.png" />
        <CheckoutHeader cart={cart} />
        <div className="checkout-page">
            <div className="page-title">Review your order</div>

            <div className="checkout-grid">
                <OrderSummary deliveryOptions={deliveryOptions} cart={cart} />
                <PaymentSummary paymentSummary={paymentSummary} />
            </div>
        </div>
    </>
    )
}