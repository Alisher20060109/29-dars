import { create } from "zustand";
interface CartState {
    cart: any[];
    addToCart: (item: any) => void;
}

export const useCartStore = create((set) => ({
    cart: [],
    addToCart: (item: any) => set((state: { cart: any; }) => ({ cart: [...state.cart, item] }))
}));