import React from 'react';
import Cartitem from './Cartitem';
import './Cart.css';
const Cart = ({cart, handleRemoveFromCart}) => {
    return (
        <div>
            <h5>Shopping: {cart.length}</h5>
            <div className='cart-container'>
                {
                    cart.map(cart=><Cartitem key={cart.id} cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cartitem>)
                }
            </div>
        </div>
    );
};

export default Cart;