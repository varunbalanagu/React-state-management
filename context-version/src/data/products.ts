export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Laptop",
    price: 999,
    image: "💻",
  },
  {
    id: "2",
    name: "Smartphone",
    price: 599,
    image: "�",
  },
  {
    id: "3",
    name: "Headphones",
    price: 199,
    image: "🎧",
  },
  {
    id: "4",
    name: "Tablet",
    price: 399,
    image: "�",
  },
  {
    id: "5",
    name: "Camera",
    price: 799,
    image: "�",
  },
  {
    id: "6",
    name: "Smart Watch",
    price: 299,
    image: "⌚",
  },
];
