import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, createProduct } from "./productsSlice";

export default function ProductsPage() {
  const dispatch = useDispatch();
  const { items, status, error, createStatus, createError } = useSelector(
    (state) => state.products
  );

  const [form, setForm] = useState({
    name: "",
    sku: "",
    price: "",
    stock: "",
  });

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.sku || !form.price || !form.stock) return;

    const payload = {
      name: form.name,
      sku: form.sku,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    dispatch(createProduct(payload)).then((action) => {
      if (action.type.endsWith("fulfilled")) {
        setForm({ name: "", sku: "", price: "", stock: "" });
      }
    });
  };

  const isLowStock = (stock) => stock <= 5;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Product Inventory</h1>
        <p className="text-sm text-gray-600">
          Manage products and monitor stock levels. Low-stock items are
          highlighted.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border">
        <div className="px-4 py-3 border-b flex items-center justify-between">
          <h2 className="font-medium">Products</h2>
          {status === "loading" && (
            <span className="text-xs text-gray-500">Loading...</span>
          )}
          {status === "failed" && (
            <span className="text-xs text-red-500">{error}</span>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">SKU</th>
                <th className="px-4 py-2 text-right">Price</th>
                <th className="px-4 py-2 text-right">Stock</th>
                <th className="px-4 py-2 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 && status === "succeeded" && (
                <tr>
                  <td
                    className="px-4 py-4 text-center text-gray-500"
                    colSpan={5}
                  >
                    No products yet. Add your first product below.
                  </td>
                </tr>
              )}
              {items.map((p) => (
                <tr
                  key={p._id}
                  className={`border-t ${
                    isLowStock(p.stock)
                      ? "bg-red-50/60"
                      : "hover:bg-gray-50/60"
                  }`}
                >
                  <td className="px-4 py-2">{p.name}</td>
                  <td className="px-4 py-2 text-gray-600">{p.sku}</td>
                  <td className="px-4 py-2 text-right">
                    ₹ {Number(p.price).toFixed(2)}
                  </td>
                  <td className="px-4 py-2 text-right font-mono">
                    {p.stock ?? 0}
                  </td>
                  <td className="px-4 py-2 text-center">
                    {isLowStock(p.stock) ? (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                        Low Stock
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        In Stock
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-4">
        <h2 className="font-medium mb-3">Add New Product</h2>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end"
        >
          <div className="col-span-2">
            <label className="block text-xs font-medium mb-1">
              Product Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="e.g. Drone Battery"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">SKU</label>
            <input
              name="sku"
              value={form.sku}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="e.g. DB-001"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Price</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="0"
              min="0"
              step="0.01"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Stock</label>
            <input
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="0"
              min="0"
            />
          </div>
          <div className="md:col-span-5 flex justify-end gap-2 mt-2">
            {createError && (
              <span className="text-xs text-red-500 self-center">
                {createError}
              </span>
            )}
            <button
              type="submit"
              disabled={createStatus === "loading"}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {createStatus === "loading" ? "Saving..." : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
