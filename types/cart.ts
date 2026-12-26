import { Product } from "../types/product";

export interface CartItem extends Product {
  quantity: number;
}

export type Order = {
  number: string;
  items: CartItem[];
  subtotal: number;
  freight: number;
};

export type CartContentType = {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateItemQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: (freight: number) => void;
  lastOrder: Order | null;
  totalItems: number;
  totalPrice: number;
};
