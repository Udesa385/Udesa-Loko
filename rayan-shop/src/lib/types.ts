export type Category =
  | "t-shirts"
  | "ensembles"
  | "shoes"
  | "jeans-pants"
  | "accessories"
  | "perfumes";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  rating: number;
  bestseller: boolean;
  featured: boolean;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutForm {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: "bank" | "cod";
}

export const CATEGORY_LABELS: Record<Category, string> = {
  "t-shirts": "T-Shirts",
  ensembles: "Ensembles",
  shoes: "Shoes",
  "jeans-pants": "Jeans & Pants",
  accessories: "Accessories",
  perfumes: "Perfumes",
};

export const CATEGORIES: Category[] = [
  "t-shirts",
  "ensembles",
  "shoes",
  "jeans-pants",
  "accessories",
  "perfumes",
];
