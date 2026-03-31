import PaystackPop from "@paystack/inline-js";
export const payNow = ({ email, amount, onSuccess }) => {
  const paystack = new PaystackPop();

  paystack.newTransaction({
    key: "pk_test_7c1d111c7c0a0ff4a55ecb4202d700380f30037f", //  Replace this
    email,
    amount: amount * 100, // Paystack uses kobo
    currency: "NGN",

    onSuccess: (transaction) => {
      console.log(transaction);
      alert("Payment Successful!");
      onSuccess(); // clear cart
    },

    onCancel: () => {
      alert("Payment Cancelled");
    },
  });
};