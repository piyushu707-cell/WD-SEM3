import React from "react";
function Cart({
  cart,
  closeCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
}) {

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 z-50">

      {/* Background */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-black/40"
      ></div>

      {/* Cart */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white p-6 shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b pb-4">

          <h2 className="text-2xl font-bold">
            🛒 Your Cart
          </h2>

          <button
            onClick={closeCart}
            className="text-2xl text-gray-500 hover:text-black"
          >
            ✕
          </button>

        </div>

        {/* Empty Cart */}
        {cart.length === 0 ? (

          <div className="flex h-64 items-center justify-center">
            <p className="text-gray-500">
              Your cart is empty
            </p>
          </div>

        ) : (

          <>
            {/* Cart Items */}
            <div className="mt-5 space-y-5 overflow-y-auto">

              {cart.map((item) => (

                <div
                  key={item.id}
                  className="flex gap-4 border-b pb-5"
                >

                  {/* Image */}
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-20 w-20 rounded-lg object-cover"
                  />

                  {/* Information */}
                  <div className="flex-1">

                    <h3 className="font-bold">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-green-600">
                      ${item.price}
                    </p>

                    {/* Quantity */}
                    <div className="mt-3 flex items-center gap-3">

                      <button
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                        className="rounded bg-gray-200 px-3 py-1 hover:bg-gray-300"
                      >
                        −
                      </button>

                      <span className="font-bold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          increaseQuantity(item.id)
                        }
                        className="rounded bg-gray-200 px-3 py-1 hover:bg-gray-300"
                      >
                        +
                      </button>

                      <button
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                        className="ml-auto text-sm text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

            {/* Total */}
            <div className="absolute bottom-0 left-0 w-full border-t bg-white p-6">

              <div className="mb-4 flex justify-between text-xl font-bold">

                <span>Total</span>

                <span className="text-green-600">
                  ${totalPrice.toFixed(2)}
                </span>

              </div>

              <button className="w-full rounded-lg bg-blue-600 py-3 font-bold text-white hover:bg-blue-700">
                Checkout
              </button>

            </div>

          </>
        )}

      </div>

    </div>
  );
}

export default Cart;