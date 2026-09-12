import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCartStore = create(
    persist(
        (set, get) => ({
            cart: [],

            addToCart: (product) => {
                const currentCart = get().cart;
                const existingItem = currentCart.find((item) => item.id === product.id);

                if (existingItem) {
                    set({
                        cart: currentCart.map((item) =>
                            item.id === product.id
                                ? { ...item, quantity: item.quantity + 1 }
                                : item,
                        ),
                    });
                } else {
                    set({ cart: [...currentCart, { ...product, quantity: 1 }] });
                }
            },

            removeFromCart: (id) => {
                set({ cart: get().cart.filter((item) => item.id !== id) });
            },

            updateQuantity: (id, quantity) => {
                if (quantity <= 0) {
                    get().removeFromCart(id);
                    return;
                }
                set({
                    cart: get().cart.map((item) => (item.id === id ? { ...item, quantity } : item)),
                });
            },

            clearCart: () => set({ cart: [] }),

            getTotalPrice: () => {
                return get().cart.reduce((total, item) => total + item.price * item.quantity, 0);
            },

            getTotalItems: () => {
                return get().cart.reduce((total, item) => total + item.quantity, 0);
            },
        }),
        {
            name: "cart-storage",
        },
    ),
);
