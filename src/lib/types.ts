export type ProductCondition = "Excellent" | "Very Good" | "Good" | "Fair";

export type ProductType =
  | "Shirts & Tops"
  | "Sweatshirts & Hoodies"
  | "Jackets & Coats"
  | "Pants"
  | "Shorts"
  | "Shoes"
  | "Accessories";

export type ProductGender = "Men" | "Women" | "Unisex";

export type Product = {
  _id: string;
  slug: string;
  title: string;
  brand: string;
  price: number;
  size: string;
  condition: ProductCondition;
  type: ProductType;
  gender: ProductGender;
  description?: string;
  imageUrl?: string;
  isStaffPick?: boolean;
  isAvailable: boolean;
  arrivedAt?: string;
};
