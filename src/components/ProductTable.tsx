import { useState } from "react";
import ProductDrawer from "./ProductDrawer";

interface Product {
  id: string;
  name: string;
  sku: string;
  warehouse: string;
  stock: number;
  demand: number;
}

interface Props {
  products: Product[];
}

export default function ProductsTable({ products }: Props) {
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;
  const [selected, setSelected] = useState<Product | null>(null);

  const start = (page - 1) * rowsPerPage;
  const paginated = products.slice(start, start + rowsPerPage);

  const getStatus = (p: Product) => {
    if (p.stock > p.demand) return "Healthy";
    if (p.stock === p.demand) return "Low";
    return "Critical";
  };

  return (
    <div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b">
            <th className="py-2">Product</th>
            <th className="py-2">SKU</th>
            <th className="py-2">Warehouse</th>
            <th className="py-2">Stock</th>
            <th className="py-2">Demand</th>
            <th className="py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((p) => {
            const status = getStatus(p);
            return (
              <tr
                key={p.id}
                className={`border-b cursor-pointer ${
                  status === "Critical" ? "bg-red-50" : ""
                }`}
                onClick={() => setSelected(p)}
              >
                <td className="py-2">{p.name}</td>
                <td className="py-2">{p.sku}</td>
                <td className="py-2">{p.warehouse}</td>
                <td className="py-2">{p.stock}</td>
                <td className="py-2">{p.demand}</td>
                <td className="py-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      status === "Healthy"
                        ? "bg-green-100 text-green-700"
                        : status === "Low"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {status}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-end mt-4 gap-2">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span className="px-2">Page {page}</span>
        <button
          onClick={() =>
            setPage((p) => (start + rowsPerPage < products.length ? p + 1 : p))
          }
          disabled={start + rowsPerPage >= products.length}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
      {selected && (
        <ProductDrawer product={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
