import { persist } from "zustand/middleware";
import { Product } from "./../types/product.types";
import { create } from "zustand";

export interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  itemsPrice: number;
  taxPrice: number;
  shippingPrice: number;
  totalPrice: number;
  updatePrices: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],
      itemsPrice: 0,
      taxPrice: 0,
      shippingPrice: 0,
      totalPrice: 0,

      addToCart: (product: Product) => {
        const { cart } = get();
        const cartItem = cart.find((item) => item._id === product._id);

        if (cartItem) {
          set((state) => ({
            cart: state.cart.map((item) =>
              item._id === product._id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          }));
        } else {
          set((state) => ({
            cart: [...state.cart, { ...product, quantity: 1 }],
          }));
        }
        get().updatePrices();
      },

      removeFromCart: (id: string) => {
        set((state) => ({
          cart: state.cart.filter((item) => item._id !== id),
        }));
        get().updatePrices();
      },

      increaseQuantity: (id: string) => {
        set((state) => ({
          cart: state.cart.map((item) =>
            item._id === id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        }));
        get().updatePrices();
      },

      decreaseQuantity: (id: string) => {
        const { cart } = get();
        const item = cart.find((item) => item._id === id);

        if (item && item.quantity > 1) {
          set((state) => ({
            cart: state.cart.map((item) =>
              item._id === id ? { ...item, quantity: item.quantity - 1 } : item
            ),
          }));
        } else {
          get().removeFromCart(id);
          return;
        }
        get().updatePrices();
      },

      updatePrices: () => {
        const { cart } = get();
        const itemsPrice = cart.reduce(
          (acc, item) => acc + item.price * item.quantity,
          0
        );
        const taxPrice = itemsPrice * 0.15;
        const shippingPrice = itemsPrice > 1000 ? 0 : 20;
        const totalPrice = itemsPrice + taxPrice + shippingPrice;

        set({
          itemsPrice: Number(itemsPrice.toFixed(2)),
          taxPrice: Number(taxPrice.toFixed(2)),
          shippingPrice: Number(shippingPrice.toFixed(2)),
          totalPrice: Number(totalPrice.toFixed(2)),
        });
      },
    }),
    {
      name: "cart-storage", // localStorage key name
      // You can also specify which parts to persist
      partialize: (state) => ({
        cart: state.cart,
        itemsPrice: state.itemsPrice,
        taxPrice: state.taxPrice,
        shippingPrice: state.shippingPrice,
        totalPrice: state.totalPrice,
      }),
    }
  )
);
