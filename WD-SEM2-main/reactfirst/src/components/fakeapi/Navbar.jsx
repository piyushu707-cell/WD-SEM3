import React from "react";
function Navbar({ cart, openCart }) {

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="sticky top-0 z-10 flex items-center justify-between bg-white px-6 py-4 shadow">

      <h1 className="text-2xl font-bold text-blue-600">
        🛍️ My Store
      </h1>

      <button
        onClick={openCart}
        className="relative rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
      >
        🛒 Cart

        {totalItems > 0 && (
          <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs text-white">
            {totalItems}
          </span>
        )}
      </button>

    </nav>
  );
}

export default Navbar;