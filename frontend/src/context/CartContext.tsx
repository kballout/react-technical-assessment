import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import axiosInstance from "../utils/axiosInstance";
import type { CartItem, ErrorType } from "../types";

export type CartState = {
  cartItems: CartItem[];
  itemCount: number;
  subtotal: number;
  loading: boolean;
  error: string | null;

  // Actions
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setCartItems: (items: CartItem[]) => void;
  setItemCount: (count: number) => void;
  setSubtotal: (subtotal: number) => void;

  // Async actions
  fetchCart: () => Promise<void>;
  addToCart: (productId: string, quantity: number) => Promise<void>;
  updateCartItem: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  resetCart: () => void;
}

export const useCartStore = create<CartState>()(
  devtools(
    persist(
      (set, get) => ({
        cartItems: [],
        itemCount: 0,
        subtotal: 0,
        loading: false,
        error: null,

        // Basic setters
        setLoading: loading => set({ loading }),
        setError: error => set({ error }),
        setCartItems: cartItems => set({ cartItems }),
        setItemCount: itemCount => set({ itemCount }),
        setSubtotal: subtotal => set({ subtotal }),

        // Reset cart
        resetCart: () =>
          set({
            cartItems: [],
            itemCount: 0,
            subtotal: 0,
            loading: false,
            error: null,
          }),

        // Fetch cart items
        fetchCart: async () => {
          const isLoggedIn = !!localStorage.getItem("token");

          if (!isLoggedIn) {
            set({
              cartItems: [],
              itemCount: 0,
              subtotal: 0,
            });
            return;
          }

          try {
            set({ loading: true, error: null });
            const response = await axiosInstance.get("/cart");
            if (response.data.success) {
              const data = response.data.data;
              set({
                cartItems: data.items || [],
                itemCount: data.itemCount || 0,
                subtotal: data.subtotal || 0,
              });
            }
          } catch (err: unknown) {
            const error = err as ErrorType;
            set({
              error: error.response?.data?.message || "Failed to fetch cart",
            });
          } finally {
            set({ loading: false });
          }
        },

        // Add item to cart
        addToCart: async (productId: string, quantity: number) => {
          const isLoggedIn = !!localStorage.getItem("token");

          if (!isLoggedIn) {
            set({ error: "Please log in to add items to cart" });
            return;
          }

          try {
            set({ error: null });
            await axiosInstance.post("/cart", {
              productId,
              quantity,
            });
            await get().fetchCart();
          } catch (err: unknown) {
            const error = err as ErrorType;
            set({
              error:
                error.response?.data?.message || "Failed to add item to cart",
            });
          }
        },

        // Update cart item
        updateCartItem: async (productId: string, quantity: number) => {
          const isLoggedIn = !!localStorage.getItem("token");

          if (!isLoggedIn) {
            set({ error: "Please log in to update cart" });
            return;
          }

          try {
            set({ error: null });
            if (quantity <= 0) {
              await get().removeFromCart(productId);
            } else {
              await axiosInstance.put(`/cart/${productId}`, {
                quantity,
              });
              await get().fetchCart();
            }
          } catch (err: unknown) {
            const error = err as ErrorType;
            set({
              error:
                error.response?.data?.message || "Failed to update cart item",
            });
          }
        },

        // Remove from cart
        removeFromCart: async (productId: string) => {
          const isLoggedIn = !!localStorage.getItem("token");

          if (!isLoggedIn) {
            set({ error: "Please log in to remove items from cart" });
            return;
          }

          try {
            set({ error: null });
            await axiosInstance.delete(`/cart/${productId}`);
            await get().fetchCart();
          } catch (err: unknown) {
            const error = err as ErrorType;
            set({
              error:
                error.response?.data?.message ||
                "Failed to remove item from cart",
            });
          }
        },

        // Clear entire cart
        clearCart: async () => {
          const isLoggedIn = !!localStorage.getItem("token");

          if (!isLoggedIn) {
            set({ error: "Please log in to clear cart" });
            return;
          }

          try {
            set({ error: null });
            await axiosInstance.delete("/cart", {});
            await get().fetchCart();
          } catch (err: unknown) {
            const error = err as ErrorType;
            set({
              error: error.response?.data?.message || "Failed to clear cart",
            });
          }
        },
      }),
      {
        name: "cart-store", // LocalStorage key
        partialize: state => ({
          // Only persist cartItems, not loading/error
          cartItems: state.cartItems,
          itemCount: state.itemCount,
          subtotal: state.subtotal,
        }),
      }
    ),
    { name: "CartStore" }
  )
);

// Hook for using cart store
export const useCart = () => useCartStore();
