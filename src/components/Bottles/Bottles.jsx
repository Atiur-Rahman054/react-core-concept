import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './Bottles.css'
import { addLocalStorage, getStoredCart, removeLocalCart } from '../../utilities/localstorage';
import Cart from '../../cart/cart';
const Bottles = ({ bottlesPromise }) => {
    const bottles = use(bottlesPromise);

    const [cart, setCart] = useState([]);
    //useEffect
    useEffect(() => {
        const storedCartIds = getStoredCart();
        // console.log(storedCartIds, bottles);
        const storedCart = [];
        for (let id of storedCartIds) {
            const cartBottles = bottles.find(bottle => bottle.id === id);
            if(cartBottles){
                storedCart.push(cartBottles);
            }
        }
        setCart(storedCart);


    }, [bottles]);
    const handleAddToCart = (bottle) => {
        const newCart = [...cart, bottle];
        setCart(newCart);

        //save the bottle id to local storage
        addLocalStorage(bottle.id);
    }
    const handleRemoveFromCart=(id)=>{
        const remainingCart = cart.filter(bottle => bottle.id !== id);
        setCart(remainingCart);
        removeLocalCart(id);
    }
    return (
        <div>
            <h2>All Bottles: {bottles.length}</h2>
            <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cart>
            <div className='bottles'>
                {
                    bottles.map(bottle => <Bottle
                        key={bottle.id}
                        bottle={bottle}
                        handleAddToCart={handleAddToCart}
                    >
                    </Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;