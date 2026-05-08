import products from "../data/products.js";
import ProductCard from "./ProductCard.jsx";

export default function ProductsSection({ cart, activeSection, setActiveSection, handleAddToCart, children }) {
  return (
    <main id="products" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-4xl font-black tracking-tight text-gray-900">Premium Digital Tools</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-500">
            Choose from our curated collection of premium digital products designed to boost your productivity and creativity.
          </p>

          <div className="mt-6 inline-flex rounded-full bg-gray-100 p-1">
            <button
              onClick={() => setActiveSection("products")}
              className={`rounded-full px-5 py-2 text-sm font-bold ${
                activeSection === "products" ? "bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white" : "text-gray-700"
              }`}
            >
              Products
            </button>
            <button
              onClick={() => setActiveSection("cart")}
              className={`rounded-full px-5 py-2 text-sm font-bold ${
                activeSection === "cart" ? "bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white" : "text-gray-700"
              }`}
            >
              Cart ({cart.length})
            </button>
          </div>
        </div>

        {activeSection === "products" ? (
          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                handleAddToCart={handleAddToCart}
                isAdded={cart.some((item) => item.id === product.id)}
              />
            ))}
          </div>
        ) : (
          children
        )}
      </div>
    </main>
  );
}
