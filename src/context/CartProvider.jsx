import {useState,useMemo} from "react";
import {CartContext} from "./CartContext.jsx";

export default function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (product) => {
        const existingItem = cartItems.find((item) => item.id === product.id);
        if (existingItem) {
            const updatedCartItems = cartItems.map( item =>
                item.id === product.id ? {...item, quantity: item.quantity+1 } : item);
            setCartItems(updatedCartItems);
        }else{
setCartItems([...cartItems, {...product, quantity: 1}]);
        }
    };
    const removeFromCart = (productId) => {
        setCartItems(
            cartItems.filter( item => item.id !==productId)
        );
    };

    const increaseQuantity = (productId) => {
        setCartItems(
            cartItems.map( item => item.id === productId ?
                {...item, quantity: item.quantity+1} : item)
        );
    };
    const decreaseQuantity = (productId) => {
        const currentItem = cartItems.find( item => item.id === productId);
        if (currentItem.quantity === 1) {
            removeFromCart(productId);
        }else{
            setCartItems(
                cartItems.map( item => item.id === currentItem.id ? {...item, quantity: item.quantity -1 } : item)
            )
        }
    };

    const value = useMemo(
        () => ({
            increaseQuantity,
                decreaseQuantity,
                addToCart,
                removeFromCart,
                cartItems,
        }), [cartItems]
    );
    return (
        <CartContext.Provider value={value}>{children}</CartContext.Provider>
    )
}