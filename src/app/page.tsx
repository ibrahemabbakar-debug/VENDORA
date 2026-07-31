import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/types/product";
const products: Product[] = [   
  { name: "Premium Sneakers", price: 45000 },
  { name: "Designer Shirt", price: 25000 },
  { name: "Leather Bag", price: 35000 },
  { name: "Classic Watch", price: 55000 },
];

export default function Home() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50">
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Featured Products
          </h1>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.name}
                name={product.name}
                price={product.price}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}