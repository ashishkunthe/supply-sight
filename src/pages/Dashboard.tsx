import { useState, useMemo } from "react";
import { useQuery } from "@apollo/client/react";
import { GET_KPIS } from "../queries/kpis";
import KpiChart from "../components/KpiCharts";
import { GET_PRODUCTS, GET_WAREHOUSES } from "../queries/product";
import ProductsTable from "../components/ProductTable";

// Types
interface Kpi {
  date: string;
  stock: number;
  demand: number;
}
interface KpiData {
  kpis: Kpi[];
}
interface KpiVars {
  range: string;
}

interface Product {
  id: string;
  name: string;
  sku: string;
  warehouse: string;
  stock: number;
  demand: number;
}
interface ProductData {
  products: Product[];
}
interface ProductVars {
  search?: string;
  warehouse?: string | null;
}

interface Warehouse {
  code: string;
  name: string;
  city: string;
  country: string;
}
interface WarehouseData {
  warehouses: Warehouse[];
}

const dateRanges = ["7d", "14d", "30d"];

export default function Dashboard() {
  const [selectedRange, setSelectedRange] = useState<string>("7d");
  const [search, setSearch] = useState<string>("");
  const [warehouse, setWarehouse] = useState<string>("");
  const [status, setStatus] = useState<string>("All");

  // KPI query
  const {
    data: kpiData,
    loading: kpiLoading,
    error: kpiError,
  } = useQuery<KpiData, KpiVars>(GET_KPIS, {
    variables: { range: selectedRange },
  });

  // Products query
  const {
    data: productData,
    loading: productsLoading,
    error: productsError,
  } = useQuery<ProductData, ProductVars>(GET_PRODUCTS, {
    variables: { search, warehouse: warehouse || null },
  });

  //Warehouses query
  const { data: warehousesData } = useQuery<WarehouseData>(GET_WAREHOUSES);

  const products = productData?.products || [];

  // Apply status filter client-side
  const filteredProducts = products.filter((p) => {
    if (status === "All") return true;
    if (status === "Healthy") return p.stock > p.demand;
    if (status === "Low") return p.stock === p.demand;
    if (status === "Critical") return p.stock < p.demand;
    return true;
  });

  // KPI Calculations
  const { totalStock, totalDemand, fillRate } = useMemo(() => {
    if (!kpiData?.kpis) return { totalStock: 0, totalDemand: 0, fillRate: 0 };

    const totalStock = kpiData.kpis.reduce((sum, k) => sum + k.stock, 0);
    const totalDemand = kpiData.kpis.reduce((sum, k) => sum + k.demand, 0);
    const fillRate =
      totalDemand > 0
        ? (
            (kpiData.kpis.reduce(
              (sum, k) => sum + Math.min(k.stock, k.demand),
              0
            ) /
              totalDemand) *
            100
          ).toFixed(1)
        : 0;

    return { totalStock, totalDemand, fillRate };
  }, [kpiData]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600">SupplySight</h1>
        <div className="flex gap-2">
          {dateRanges.map((range) => (
            <button
              key={range}
              onClick={() => setSelectedRange(range)}
              className={`px-3 py-1 rounded-full border ${
                selectedRange === range
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-4 p-6">
        <div className="p-4 bg-white rounded-xl shadow-sm text-center">
          <h2 className="text-gray-500">Total Stock</h2>
          <p className="text-xl font-bold text-blue-600">
            {kpiLoading ? "..." : totalStock}
          </p>
        </div>
        <div className="p-4 bg-white rounded-xl shadow-sm text-center">
          <h2 className="text-gray-500">Total Demand</h2>
          <p className="text-xl font-bold text-blue-600">
            {kpiLoading ? "..." : totalDemand}
          </p>
        </div>
        <div className="p-4 bg-white rounded-xl shadow-sm text-center">
          <h2 className="text-gray-500">Fill Rate</h2>
          <p className="text-xl font-bold text-blue-600">
            {kpiLoading ? "..." : `${fillRate}%`}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="p-6">
        {kpiLoading ? (
          <div className="h-64 bg-white rounded-xl shadow-sm flex items-center justify-center">
            Loading chart...
          </div>
        ) : kpiError ? (
          <div className="text-red-500">Error loading chart</div>
        ) : (
          <KpiChart data={kpiData?.kpis || []} />
        )}
      </div>

      {/* Filters Row */}
      <div className="flex gap-4 px-6 py-4">
        {/* Search */}
        <input
          type="text"
          placeholder="Search product by Name, SKU"
          className="border rounded-lg px-3 py-2 flex-1"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Warehouse Dropdown */}
        <select
          className="border rounded-lg px-3 py-2"
          value={warehouse}
          onChange={(e) => setWarehouse(e.target.value)}
        >
          <option value="">All Warehouses</option>
          {warehousesData?.warehouses.map((w) => (
            <option key={w.code} value={w.code}>
              {w.name} ({w.code})
            </option>
          ))}
        </select>

        {/* Status Dropdown */}
        <select
          className="border rounded-lg px-3 py-2"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>All</option>
          <option>Healthy</option>
          <option>Low</option>
          <option>Critical</option>
        </select>
      </div>

      {/* Debug placeholder: show filtered products length */}
      <div className="px-6 pb-6 text-sm text-gray-500">
        Showing {filteredProducts.length} products
      </div>

      <div className="p-6">
        <div className="bg-white rounded-xl shadow-sm p-4">
          {productsLoading ? (
            <div className="text-gray-500">Loading products...</div>
          ) : productsError ? (
            <div className="text-red-500">Error loading products</div>
          ) : (
            <ProductsTable products={filteredProducts} />
          )}
        </div>
      </div>
    </div>
  );
}
