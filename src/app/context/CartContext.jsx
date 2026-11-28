
"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

const CART_STORAGE_KEY = "foodly-cart";

export const useCart = () => useContext(CartContext);

export default function CartProvider({ children }) {
    const [cart, setCart] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load the saved cart once, on mount
    useEffect(() => {
        try {
            const storedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
            if (Array.isArray(storedCart)) {
                setCart(storedCart);
            }
        } catch {
            setCart([]);
        } finally {
            setIsLoaded(true);
        }
    }, []);

    // Only start saving after the cart has been loaded from storage,
    // otherwise the empty first render would wipe the saved cart
    useEffect(() => {
        if (!isLoaded) return;

        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    }, [cart, isLoaded]);

    const addToCart = (food) => {
        setCart((prev) => {
            const existingFood = prev.find((item) => item._id === food._id);

            if (existingFood) {
                return prev.map((item) =>
                    item._id === food._id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...prev, { ...food, quantity: 1 }];
        });
    };

    const increaseQuantity = (id) => {
        setCart((prev) =>
            prev.map((item) =>
                item._id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    const decreaseQuantity = (id) => {
        setCart((prev) =>
            prev
                .map((item) =>
                    item._id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((item) => item._id !== id));
    };

    const isInCart = (id) => cart.some((item) => item._id === id);

    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    const totalPrice = cart.reduce(
        (total, item) =>
            total + (item.discountPrice || item.price) * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                increaseQuantity,
                decreaseQuantity,
                removeFromCart,
                isInCart,
                totalItems,
                totalPrice,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}
