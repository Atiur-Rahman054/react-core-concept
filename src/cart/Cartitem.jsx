import React from 'react';

const Cartitem = ({ cart, handleRemoveFromCart }) => {
    return (
        <div>
            <img src={cart.img} alt="" />
            <button onClick={() => handleRemoveFromCart(cart.id)} className='button'>x</button>
        </div>
    );
};

export default Cartitem;