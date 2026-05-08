import { Check } from "lucide-react";
import { ProductIcon } from "../utils/iconMap.jsx";

const tagClasses = {
  "Best Seller": "bg-yellow-100 text-yellow-700",
  Popular: "bg-purple-100 text-purple-700",
  New: "bg-green-100 text-green-700",
};

export default function ProductCard({ product, handleAddToCart, isAdded }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-50 text-purple-600">
          <ProductIcon name={product.icon} />
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tagClasses[product.tagType]}`}>
          {product.tagType}
        </span>
      </div>

      <h3 className="mt-6 text-lg font-bold text-gray-900">{product.name}</h3>
      <p className="mt-3 min-h-[56px] text-sm leading-6 text-gray-500">{product.description}</p>

      <div className="mt-5">
        <span className="text-2xl font-extrabold text-gray-900">${product.price}</span>
        <span className="text-sm text-gray-500">/{product.period}</span>
      </div>

      <ul className="mt-4 space-y-2">
        {product.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
            <Check size={15} className="text-green-500" />
            {feature}
          </li>
        ))}
      </ul>

      <button
        onClick={() => handleAddToCart(product)}
        className="mt-6 w-full rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 py-3 text-sm font-bold text-white transition hover:scale-[1.02]"
      >
        {isAdded ? "Added to Cart" : "Buy Now"}
      </button>
    </div>
  );
}
