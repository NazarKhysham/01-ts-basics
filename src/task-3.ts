const usernames: string[] = ["Nazar", "Alex", "Anna"];
const ratings: number[] = [5, 4, 3];

interface Product {
  id: number;
  title: string;
}

const products: Product[] = [
  { id: 1, title: "Laptop" },
  { id: 2, title: "Phone" },
  { id: 3, title: "Tablet" },
];

console.log(usernames);
console.log(ratings);
console.log(products);
