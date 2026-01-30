import axios from 'axios';
import { useState } from 'react';
import { formatMoney } from '../../utils/money';

export function CartItemDetails({ cartItem, loadCart }) {

    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [newQuantity, setNewQuantity] = useState('');

    const openUpdateModal = () => {
        setNewQuantity('');
        setShowUpdateModal(true);
    };

    const closeUpdateModal = () => {
        setShowUpdateModal(false);
        setNewQuantity('');
    };

    const updateCartItem = async () => {
        if (newQuantity && !isNaN(newQuantity) && newQuantity > 0) {
            await axios.put(`/api/cart-items/${cartItem.productId}`, {
                quantity: Number(newQuantity)   
            });
            await loadCart();
            closeUpdateModal();
        }
    };

    const deleteCartItem = async () => {
        await axios.delete(`/api/cart-items/${cartItem.productId}`);
        await loadCart();
    };

    return (
        <>
            <img className="product-image"
                src={cartItem.product.image} />

            <div className="cart-item-details">
                <div className="product-name">
                    {cartItem.product.name}
                </div>
                <div className="product-price">
                    {formatMoney(cartItem.product.priceCents)}
                </div>
                <div className="product-quantity">
                    <span>
                        Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                    </span>
                    <span className="update-quantity-link link-primary" onClick={openUpdateModal}>
                        Update
                    </span>
                    <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>
                        Delete
                    </span>
                </div>
            </div>

            {showUpdateModal && (
                <div className="modal-overlay" onClick={closeUpdateModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h3>Update Quantity</h3>
                        <div className="product-quantity-container">
                            <select 
                                value={newQuantity} 
                                onChange={(e) => setNewQuantity(e.target.value)}
                            >
                                <option value="">Select the quantity</option>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                                <option value="6">6</option>
                                <option value="7">7</option>
                                <option value="8">8</option>
                                <option value="9">9</option>
                                <option value="10">10</option>
                            </select>
                        </div>
                        <div className="modal-buttons">
                            <button className="button-primary" onClick={updateCartItem}>Save</button>
                            <button className="button-secondary" onClick={closeUpdateModal}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}