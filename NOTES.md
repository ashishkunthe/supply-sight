## 🏗 Tech Stack

- **React + TypeScript** → strong typing and clean structure.
- **Tailwind CSS** → fast styling with utility classes.
- **Apollo Client** → GraphQL queries, mutations, and caching.
- **Recharts** → line chart for stock vs demand trends.

---

## 🎯 What Was Implemented

- **Top Bar**

  - SupplySight logo text.
  - Date range selector (7d / 14d / 30d) linked to KPI & chart data.

- **KPI Cards**

  - Total Stock (sum of stock).
  - Total Demand (sum of demand).
  - Fill Rate = `(sum(min(stock, demand)) / sum(demand)) * 100`.

- **Chart**

  - Line chart of stock vs demand over time using `kpis(range)`.
  - Responsive layout with Recharts.

- **Filters Row**

  - Search input (by name, SKU, ID).
  - Warehouse dropdown (populated dynamically from `warehouses`).
  - Status filter (Healthy / Low / Critical, applied client-side).

- **Products Table**

  - Columns: Product, SKU, Warehouse, Stock, Demand, Status.
  - Status pills (green = Healthy, yellow = Low, red = Critical).
  - Critical rows lightly red-tinted.
  - Pagination (10 rows per page).

- **Row Click → Drawer**
  - Product details.
  - Update Demand form (`updateDemand` mutation).
  - Transfer Stock form (`transferStock` mutation).
  - Table auto-refreshes after mutations.

---

## ⚖️ Trade-offs & Decisions

- **Refetch vs Cache Update**

  - Used `refetchQueries` after mutations for simplicity.
  - Could optimize with Apollo cache updates to avoid extra network requests.

- **Status Filter**

  - Applied client-side for clarity (Healthy / Low / Critical).
  - Could be pushed to server-side in real-world scale.

- **Styling**

  - Used Tailwind utility classes directly.
  - In larger apps, could abstract into reusable UI components.

- **Chart Library Choice**
  - Picked **Recharts** for speed and simplicity.
  - In production, might use **Victory** or **ECharts** for more advanced features.
