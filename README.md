# SupplySight Dashboard (Frontend)

Frontend of the **SupplySight Dashboard** built with **React, TypeScript, Tailwind, Apollo Client, and Recharts**.
This app consumes a **GraphQL backend** (Node.js Apollo Server).

👉 Backend repo: [SupplySight Backend](https://github.com/your-username/supply-sight-backend)

---

## 🚀 Features

- KPI Cards (Total Stock, Total Demand, Fill Rate)
- Line Chart (Stock vs Demand trend using Recharts)
- Filters (Search, Warehouse, Status)
- Products Table (with status pills, row highlighting, pagination)
- Row click → Drawer with product details
- Update Demand & Transfer Stock mutations
- Auto-refresh after mutations

---

## 🛠️ Tech Stack

- React + TypeScript
- Tailwind CSS
- Apollo Client (GraphQL queries & mutations)
- Recharts (line chart visualization)

---

## 📂 Project Structure

```
frontend/
├── src
│   ├── components
│   │   ├── KpiChart.tsx
│   │   ├── ProductsTable.tsx
│   │   └── ProductDrawer.tsx
│   ├── pages
│   │   └── Dashboard.tsx
│   ├── queries
│   │   ├── kpis.ts
│   │   ├── products.ts
│   │   └── mutations.ts
│   ├── apolloClient.ts
│   └── App.tsx
├── index.html
└── package.json
```

---

## ⚡ Setup & Run (Frontend)

### 1. Clone Repo

```bash
git clone https://github.com/your-username/supply-sight-frontend.git
cd supply-sight-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure GraphQL Endpoint

Update `src/apolloClient.ts` if your backend URL is different:

```ts
const client = new ApolloClient({
  link: new HttpLink({
    uri: "http://localhost:4000/graphql", // backend endpoint
  }),
  cache: new InMemoryCache(),
});
```

### 4. Start Frontend

```bash
npm run dev
```

- Open in browser:

  ```
  http://localhost:5173
  ```

---

## 🧪 Testing the App

- Switch date ranges (7d / 14d / 30d) → KPI cards & chart update.
- Use search box, warehouse dropdown, or status filter → table updates live.
- Table shows product details, stock, demand, and status pills.
- Pagination: 10 products per page.
- Clicking a row opens drawer → update demand or transfer stock → data refreshes automatically.

---

## 📝 Notes

See [`NOTES.md`](./NOTES.md) for:

- Tech choices
- Trade-offs
- Improvements

---

👉 Don’t forget to set up the backend first from here:
