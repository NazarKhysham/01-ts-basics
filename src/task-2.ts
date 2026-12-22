interface Product {
  readonly id: number;
  title: string;
  description?: string;
}

const product: Product = {
  id: 1,
  title: "Laptop",
  description: "Apple MacBook Pro",
};

console.log(product);
