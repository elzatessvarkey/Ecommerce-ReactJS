import axios from 'axios'
import { useState, useEffect } from 'react'
import { Fragment } from 'react'
import dayjs from 'dayjs'
import { Header } from '../../components/Header'
import { Link } from 'react-router'
import BuyAgainIcon from '../../assets/images/icons/buy-again.png';
import './OrdersPage.css'
import { formatMoney } from '../../utils/money'

export function OrdersPage({ cart }) {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        axios.get('/api/orders?expand=products')
            .then((response) => {
                setOrders(response.data.data);
            })
            .catch((error) => {
                console.error('Error fetching orders:', error);
            });
        }, []);

    return (
        <>
            <title>Orders</title>
            <link rel="icon" type="image/svg+xml" href="/orders-favicon.png" />
            <Header cart={cart}/>

            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                <div className="orders-grid">
                    {orders.map((order) => {
                        return (
                        <div key={order.id} className="order-container">

                        <div className="order-header">
                            <div className="order-header-left-section">
                                <div className="order-date">
                                    <div className="order-header-label">Order Placed:</div>
                                    <div>{dayjs(order.orderTimeMs).format('MMMM D, YYYY')}</div>
                                </div>
                                <div className="order-total">
                                    <div className="order-header-label">Total:</div>
                                    <div>{formatMoney(order.totalCostCents)}</div>
                                </div>
                            </div>

                            <div className="order-header-right-section">
                                <div className="order-header-label">Order ID:</div>
                                <div>{order.id}</div>
                            </div>
                        </div>

                        <div className="order-details-grid">
                            {order.products.map((orderProducts) => {
                                return (
                                    <Fragment key={orderProducts.productDetails.id}>
                                        <div className="product-image-container">
                                            <img src={orderProducts.productDetails.image} />
                                        </div>

                                        <div className="product-details">
                                            <div className="product-name">
                                                {orderProducts.productDetails.name}
                                            </div>
                                            <div className="product-delivery-date">
                                                Arriving on: {dayjs(orderProducts.estimatedDeliveryTimeMs).format('MMMM D')}
                                            </div>
                                            <div className="product-quantity">
                                                Quantity: {orderProducts.quantity}
                                            </div>
                                            <button className="buy-again-button button-primary">
                                                <img className="buy-again-icon" src={BuyAgainIcon} />
                                                <span className="buy-again-message">Add to Cart</span>
                                            </button>
                                        </div>

                                        <div className="product-actions">
                                            <Link to="/tracking">
                                                <button className="track-package-button button-secondary">
                                                    Track package
                                                </button>
                                            </Link>
                                        </div>
                                    </Fragment>
                                );
                            }
                            )}
                        </div>
                    </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}