import { Fragment } from 'react'
import dayjs from 'dayjs'
import { Link } from 'react-router'
import axios from 'axios'
import BuyAgainIcon from '../../assets/images/icons/buy-again.png';

export function OrderDetailsGrid({ order, loadCart }) {

    return (
        <div className="order-details-grid">
            {order.products.map((orderProducts) => {

    const addToCartAgain = async() => {
        await axios.post('/api/cart-items', {
            productId: orderProducts.productDetails.id,
            quantity: orderProducts.quantity
        });
        await loadCart();
    }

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
                                <span className="buy-again-message" onClick={addToCartAgain}>Add to Cart</span>
                            </button>
                        </div>

                        <div className="product-actions">
                            <Link to={`/tracking/${order.id}/${orderProducts.productDetails.id}`}>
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
    )
}