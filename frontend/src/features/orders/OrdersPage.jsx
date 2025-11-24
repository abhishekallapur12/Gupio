import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "./ordersSlice";

export default function OrdersPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.orders);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchOrders());
    }
  }, [status, dispatch]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Orders</h1>
        <p className="text-sm text-gray-600">
          View placed orders and their status.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border">
        <div className="px-4 py-3 border-b flex items-center justify-between">
          <h2 className="font-medium">Order List</h2>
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
                <th className="px-4 py-2 text-left">Order ID</th>
                <th className="px-4 py-2 text-left">Customer</th>
                <th className="px-4 py-2 text-left">Items</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-right">Created At</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 && status === "succeeded" && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-4 text-center text-gray-500"
                  >
                    No orders yet.
                  </td>
                </tr>
              )}
              {items.map((order) => (
                <tr key={order._id} className="border-t hover:bg-gray-50/60">
                  <td className="px-4 py-2 font-mono text-xs">
                    {order._id}
                  </td>
                  <td className="px-4 py-2">
                    {order.customerName || "N/A"}
                  </td>
                  <td className="px-4 py-2">
                    <ul className="space-y-1">
                      {order.items?.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-1">
                          <span className="font-medium">
                            {item.productName ||
                              item.product?.name ||
                              "Product"}
                          </span>
                          <span className="text-gray-500 text-xs">
                            × {item.quantity}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        order.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : order.status === "cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {order.status || "pending"}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-right text-xs text-gray-500">
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleString()
                      : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
