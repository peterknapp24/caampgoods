export type NavLeaf = { label: string; href: string };
export type NavBranch = { label: string; children: (NavLeaf | NavBranch)[] };
export type NavNode = NavLeaf | NavBranch;

export const isBranch = (n: NavNode): n is NavBranch => "children" in n;

export const navTree: NavBranch[] = [
  {
    label: "Shop",
    children: [
      { label: "New Arrivals", href: "/new-arrivals" },
      { label: "Staff Picks", href: "/staff-picks" },
      { label: "All Products", href: "/products" },
      {
        label: "By Garment",
        children: [
          { label: "Shirts & Tops", href: "/products?type=Shirts+%26+Tops" },
          {
            label: "Sweatshirts & Hoodies",
            href: "/products?type=Sweatshirts+%26+Hoodies",
          },
          {
            label: "Jackets & Coats",
            href: "/products?type=Jackets+%26+Coats",
          },
          { label: "Shorts", href: "/products?type=Shorts" },
          { label: "Pants", href: "/products?type=Pants" },
          { label: "Shoes", href: "/products?type=Shoes" },
          { label: "Accessories", href: "/products?type=Accessories" },
        ],
      },
    ],
  },
  {
    label: "About Us",
    children: [
      { label: "About", href: "/about" },
      { label: "Shipping", href: "/shipping" },
      { label: "Pick Up Orders", href: "/pick-up" },
    ],
  },
];

export const navFlat: NavLeaf[] = [
  { label: "Search", href: "/search" },
  { label: "Account", href: "/account" },
];

export const social = {
  instagram: "https://instagram.com/caampgoods",
};

export const contactEmail = "hello@caampgoods.com";
