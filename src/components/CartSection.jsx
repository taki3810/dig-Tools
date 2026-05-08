import { ShoppingCart } from "lucide-react";
import { ProductIcon } from "../utils/iconMap.jsx";

export default function CartSection({ cart, totalPrice, handleRemoveFromCart, handleCheckout }) {
  return (
    <section className="mx-auto mt-12 max-w-4xl rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
      <h3 className="text-lg font-black text-gray-900">Your Cart</h3>

      {cart.length === 0 ? (
        <div className="py-14 text-center">
          <ShoppingCart className="mx-auto text-gray-300" size={52} />
          <h4 className="mt-4 text-2xl font-black text-gray-900">Your cart is empty</h4>
          <p className="mt-2 text-sm text-gray-500">Please add some products from the product section.</p>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-xl bg-gray-50 px-5 py-4">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-50 text-purple-600">
                  <ProductIcon name={item.icon} size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{item.name}</h4>
                  <p className="text-xs text-gray-500">${item.price}</p>
                </div>
              </div>
              <button
                onClick={() => handleRemoveFromCart(item.id)}
                className="text-xs font-bold text-rose-500 transition hover:text-rose-700"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="flex items-center justify-between pt-3 text-sm font-bold">
            <span>Total:</span>
            <span>${totalPrice}</span>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 py-3 text-sm font-bold text-white transition hover:scale-[1.01]"
          >
            Proceed To Checkout
          </button>
        </div>
      )}
    </section>
  );
}
