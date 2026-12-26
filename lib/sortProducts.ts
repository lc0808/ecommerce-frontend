import { Product, SortOrder } from "../types/product";

const getFinalPrice = (product: Product) =>
  product.promotional_price ?? product.price;

export function sortProducts(products: Product[], order: SortOrder) {
  switch (order) {
    case SortOrder.LowestPrice:
      return [...products].sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
    case SortOrder.HighestPrice:
      return [...products].sort((a, b) => getFinalPrice(b) - getFinalPrice(a));
    case SortOrder.Name:
      return [...products].sort((a, b) =>
        a.name.localeCompare(b.name, "pt-BR")
      );
    default:
      return products;
  }
}
