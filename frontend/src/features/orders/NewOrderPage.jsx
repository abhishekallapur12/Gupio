import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../products/productsSlice";
import { createOrder } from "./ordersSlice";

export default function NewOrderPage() {
  const dispatch = useDispatch();
  const { items: products, status: productsStatus } = useSelector(
    (state) => state.products
  );
  const { createStatus, createError } = useSelector((state) => state.orders);

  const [customerName, setCustomerName] = useState("");
  const [lines, setLines] = useState([{ productId: "", quantity: 1 }]);

  useEffect(() => {
    if (productsStatus === "idle") {
      dispatch(fetchProducts());
    }
  }, [productsStatus, dispatch]);

  const handleLineChange = (index, field, value) => {
    setLines((prev) =>
      prev.map((line, i) =>
        i === index ? { ...line, [field]: value } : line
      )
    );
  };

  const addLine = () => {
    setLines((prev) => [...prev, { productId: "", quantity: 1 }]);
  };

  const removeLine = (index) => {
    setLines((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const filteredLines = lines.filter(
      (l) => l.productId && Number(l.quantity) > 0
    );
    if (!customerName || filteredLines.length === 0) return;

    const payload = {
      customerName,
      items: filteredLines.map((l) => ({
        productId: l.productId,
        quantity: Number(l.quantity),
      })),
    };

    dispatch(createOrder(payload)).then((action) => {
      if (action.type.endsWith("fulfilled")) {
        setCustomerName("");
        setLines([{ productId: "", quantity: 1 }]);
      }
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Place New Order</h1>
        <p className="text-sm text-gray-600">
          Select product(s) and quantity. When the order is created, inventory
          stock will be reduced on the backend.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-sm border p-4 space-y-4"
      >
        <div>
          <label className="block text-xs font-medium mb-1">
            Customer Name
          </label>
          <input
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
            placeholder="e.g. Hawk Aero Systems"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-medium text-sm">Order Items</h2>
            <button
              type="button"
              onClick={addLine}
              className="text-xs px-3 py-1 rounded-full border border-dashed border-gray-400 hover:bg-gray-50"
            >
              + Add Line
            </button>
          </div>
          <div className="space-y-2">
            {lines.map((line, index) => (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-7 gap-3 items-end"
              >
                <div className="md:col-span-4">
                  <label className="block text-xs font-medium mb-1">
                    Product
                  </label>
                  <select
                    value={line.productId}
                    onChange={(e) =>
                      handleLineChange(index, "productId", e.target.value)
                    }
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white"
                  >
                    <option value="">Select product</option>
                    {products.map((p) => (
                      <option key={p._id} value={p._id}>
                        {p.name} (Stock: {p.stock})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium mb-1">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={line.quantity}
                    onChange={(e) =>
                      handleLineChange(index, "quantity", e.target.value)
                    }
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div className="md:col-span-1 flex justify-end">
                  {lines.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeLine(index)}
                      className="text-xs px-3 py-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3 items-center">
          {createError && (
            <span className="text-xs text-red-500">{createError}</span>
          )}
          <button
            type="submit"
            disabled={createStatus === "loading"}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700 disabled:opacity-60"
          >
            {createStatus === "loading" ? "Placing..." : "Place Order"}
          </button>
        </div>
      </form>

      {productsStatus === "loading" && (
        <p className="text-xs text-gray-500">Loading products...</p>
      )}
    </div>
  );
}
