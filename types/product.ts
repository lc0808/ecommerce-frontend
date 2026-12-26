export enum ProductCategory {
  All = "all",
  Sneakers = "Tênis",
  TShirts = "Camisetas",
  Pants = "Calças",
}

export enum SortOrder {
  Default = "default",
  LowestPrice = "lowest-price",
  HighestPrice = "highest-price",
  Name = "name",
}

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  promotional_price?: number;
  image: string;
  category: string;
  discount_percentage?: number;
};
