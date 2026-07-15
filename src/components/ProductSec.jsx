import products from "../Dummyproducts/products";
import ProductCard from './ProductCard'

const ProductSec = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-3xl font-semibold text-stone-900">Our Products</h2>
        <button className="inline-flex items-center rounded-full border border-stone-900 bg-white px-5 py-3 text-sm font-semibold text-stone-900 transition hover:bg-stone-100">
          View all Products
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} itemId={product.id} />
        ))}
      </div>
    </div>
  );
};

export default ProductSec;