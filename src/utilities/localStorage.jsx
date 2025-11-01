//get data from local storage
const getCartFromLocalStorage = () => {
    const storedCartString = localStorage.getItem('cart');
    if (storedCartString) {
        const storedCart = JSON.parse(storedCartString);
        return storedCart;
    }
    return [];
}

//save item to local storage
const saveCartToLocalStorage=(cart)=>{
    const cartStringify = JSON.stringify(cart);
    localStorage.setItem('cart', cartStringify);
}

//add data to local storage
const addItemToLocalStorage = (id) => {
    const cart = getCartFromLocalStorage();
    const newCart = [...cart, id];
    //call save function to save data 
    saveCartToLocalStorage(newCart);
}

//remove data from local storage
const removeCartFromLocalStorage =(id) => {
    const storedCart = getCartFromLocalStorage();
    const remainingCart = storedCart.filter(storedid => storedid !== id);
    saveCartToLocalStorage(remainingCart);
}

export{
    getCartFromLocalStorage as getStoredCart,
    addItemToLocalStorage as addLocalStorage,
    removeCartFromLocalStorage as removeLocalCart
}