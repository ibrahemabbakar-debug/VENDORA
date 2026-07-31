type ProductCardProps = {
  name: string;
  price: number;
};

export default function ProductCard({
  name,
  price,
}: ProductCardProps) {
  return (
    <article className="rounded-xl border bg-white p-4">
      <div className="mb-4 aspect-square rounded-lg bg-gray-100" />

      <h2 className="font-semibold text-gray-900">{name}</h2>

      <p className="mt-1 font-medium text-gray-600">
        ₦{price.toLocaleString()}
      </p>
    </article>
  );
}