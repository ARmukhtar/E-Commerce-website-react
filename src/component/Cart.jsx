import { useCart } from "../Context/CartContext"; 
import { payNow } from "../utils/payment";

export default function Cart() {
  const { cart, removeFromCart, total, clearCart } = useCart();

  const handlePayment = () => {
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    payNow({
      email: "customer@email.com", //  make dynamic later
      amount: total,
      onSuccess: () => {
        clearCart();
      },
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 mt-10 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20">

      <h2 className="text-2xl font-bold mb-6 text-yellow-400">
        Your Cart
      </h2>

      {cart.length === 0 && <p>Your cart is empty</p>}

      {cart.map((item, index) => (
        <div
          key={index}
          className="flex justify-between items-center mb-4 border-b border-white/10 pb-2"
        >
          <span>{item.name}</span>

          <div className="flex items-center gap-4">
            <span>${item.salePrice}</span>

            <button
              onClick={() => removeFromCart(index)}
              className="text-red-400 hover:text-red-600"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {/* TOTAL */}
      <div className="mt-6 flex justify-between text-lg font-semibold">
        <span>Total:</span>
        <span className="text-yellow-400">${total}</span>
      </div>

      {/* PAY BUTTON */}
      <button
        onClick={handlePayment}
        className="mt-6 w-full bg-green-500 hover:bg-green-400 text-black font-bold py-3 rounded-xl transition shadow-lg"
      >
        Pay Now 
      </button>

    </div>
  );
}