import { createContext, useContext, useState, useEffect } from "react";
import {authFetch,getAccessToken} from "../utils/auth";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const BASE_URL = (import.meta.env.VITE_DJANGO_BASE_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");

    const [cartItems, setCartItems] = useState([]);
    const [total, setTotal] = useState(0);
    //fetch cart items from backend on mount
    const fetchCartItems = async () => {
        const token = getAccessToken();
        if (!token) {
            setCartItems([]);
            setTotal(0);
            return;
        }
        try {
            const response = await authFetch(`${BASE_URL}/api/cart/`)
            
            const data = await response.json();
            setCartItems(data.items ?? []);
            setTotal(data.total ?? 0);
        }
        catch (error) {
            console.error("Error fetching cart items:", error);
        }
    };

    useEffect(() => {
        fetchCartItems();
    }, []);


// Add to cart
    const addToCart = async (productId) => {
        const token = getAccessToken();
        if (!token) {
            console.error("Please log in to add items to your cart.");
            return;
        }
        try{
            const response = await authFetch(`${BASE_URL}/api/cart/add/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ product_id: productId })
            });
            fetchCartItems();
            if (!response.ok) {
                throw new Error("Failed to add item to cart");
            }
            await response.json();
        }
        catch (error) {
            console.error("Error adding item to cart:", error);
        }
    };



    const removeFromCart = async (itemId) => {
        const token = getAccessToken();
        if (!token) {
            console.error("Please log in to modify your cart.");
            return;
        }
        try {
            const response = await authFetch(`${BASE_URL}/api/cart/remove/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ item_id: itemId })
            });
            fetchCartItems();
            if (!response.ok) {
                throw new Error("Failed to remove item from cart");
            }
            await response.json();
        }
        catch (error) {
            console.error("Error removing item from cart:", error);
        }
    };

    //Update Quantity
    const updateQuantity =async (itemId, quantity) => {
        if (quantity < 1) {
            await removeFromCart(itemId);
            return;
        } // Prevent quantity from going below 1
        const token = getAccessToken();
        if (!token) {
            console.error("Please log in to modify your cart.");
            return;
        }
        try {
            const response = await authFetch(`${BASE_URL}/api/cart/update/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ item_id: itemId, quantity })
            });
            fetchCartItems();
            if (!response.ok) {
                throw new Error("Failed to update cart item quantity");
            }
            await response.json();
        }
        catch (error) {
            console.error("Error updating cart item quantity:", error);
        }
    };

    const clearCart = async () => {
        const token = getAccessToken();
        if (!token) {
            console.error("Please log in to clear your cart.");
            return;
        }
        try {
            const response = await authFetch(`${BASE_URL}/api/cart/clear/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                }
            });
            fetchCartItems();
            if (!response.ok) {
                throw new Error("Failed to clear cart");
            }
            await response.json();
        }
        catch (error) {
            console.error("Error clearing cart:", error);
        }
    };

    return (
        <CartContext.Provider value={{ cartItems,total, addToCart, removeFromCart, updateQuantity, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);

