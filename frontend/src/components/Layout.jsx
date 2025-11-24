import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
         <div>
           <img
        src="/gupio.svg"
        alt="GUPIO Logo"
        className="h-10 object-contain"
  />
</div>
          <nav className="flex gap-4 text-sm">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `px-3 py-1 rounded-full ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              Products
            </NavLink>
            <NavLink
              to="/orders"
              className={({ isActive }) =>
                `px-3 py-1 rounded-full ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              Orders
            </NavLink>
            <NavLink
              to="/orders/new"
              className={({ isActive }) =>
                `px-3 py-1 rounded-full ${
                  isActive
                    ? "bg-green-600 text-white"
                    : "text-green-700 hover:bg-green-50"
                }`
              }
            >
              New Order
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
        <Outlet />
      </main>

      <footer className="border-t bg-white">
        <div className="max-w-6xl mx-auto px-4 py-3 text-xs text-gray-500 flex justify-between">
          <span>© {new Date().getFullYear()} GUPIO</span>
          <a href="https://www.gupio.in" target="_blank" rel="noreferrer">
            www.gupio.in
          </a>
        </div>
      </footer>
    </div>
  );
}
