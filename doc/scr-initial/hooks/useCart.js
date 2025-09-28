import { useState } from 'react';
export const useCart = () => {
    const [cart, setCart] = useState([]);
    // const addToCart = (product) => {
    //     setCart((prev) => {
    //         const existing = prev.find((item) => item.id === product.id);
    //         if (existing) {
    //             return prev.map((item) =>
    //                 item.id === product.id ? { ...item, qty: item.qty + 1 } : item
    //             );
    //         }
    //         return [...prev, { ...product, qty: 1 }];
    //     });
    // };
    const addToCart = (product) => {
        setCart((existing) => {
            const item = existing.find((item) => item.id === product.id);
            if (item) return existing; // already in cart
            return [...existing, product]; // add new item
        });
    };
    return { cart, addToCart };
}