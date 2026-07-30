import Header from "@/components/Header";

export default function Home() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50">
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 sm:text-sm">
            Shop local. Buy with confidence.
          </p>

          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Discover products from trusted vendors across West Africa.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            Shop products, discover local businesses, and buy with confidence
            through VENDoRA.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button className="rounded-lg bg-black px-6 py-3 font-medium text-white">
              Start shopping
            </button>

            <button className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium">
              Become a vendor
            </button>
          </div>
        </section>
      </main>
    </>
  );
}