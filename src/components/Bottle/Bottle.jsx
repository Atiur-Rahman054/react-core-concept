import React from 'react';
import './Bottle.css'
const Bottle = ({ bottle, handleAddToCart }) => {
    // console.log(bottle);
    const { name, price, img, stock } = bottle;
    return (
        <div className='bottle'>
            <img src={img} alt="" />
            {name}
            <p>Price: ${price}</p>
            <p>{stock} remaining</p>
            <button onClick={() => handleAddToCart(bottle)} className='button'>Buy Now</button>
        </div>
    );
};

export default Bottle;