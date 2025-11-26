import { useMemo, useState, useRef, useEffect } from "react";
import StationView from "./components/StationView";
import productsJson from "./data/mock-product.json";
import productionJson from "./data/mock-production.json";
import type { Product, Production } from "./types";

const products: Product[] = (productsJson as { products: Product[] }).products;
const productions: Production[] = (productionJson as { data: Production[] }).data;

// ---------------- Factory Dropdown ----------------
function FactoryDropdown({
  selectedFactories,
  onChange,
}: {
  selectedFactories: number[];
  onChange: (factories: number[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const factories = [
    { id: 1, name: "Factory 1" },
    { id: 2, name: "Factory 2" },
  ];

  const toggle = (id: number) => {
    if (selectedFactories.includes(id)) onChange(selectedFactories.filter(f => f !== id));
    else onChange([...selectedFactories, id]);
  };

  return (
    <div className="relative" ref={ref}>
      <label className="text-sm font-medium mb-1 block">Factory</label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full border px-3 py-2 rounded text-left flex justify-between items-center focus:ring-2 focus:ring-blue-400"
      >
        <span>
          {selectedFactories.length === 0
            ? "Select Factories"
            : selectedFactories
                .map(id => factories.find(f => f.id === id)?.name)
                .filter(Boolean)
                .join(", ")}
        </span>
        {/* 🔹 ลูกศรลง */}
        <svg
          className={`w-4 h-4 ml-2 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute z-10 mt-1 w-full bg-white border rounded shadow max-h-48 overflow-y-auto">
          {factories.map(f => (
            <label
              key={f.id}
              className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedFactories.includes(f.id)}
                onChange={() => toggle(f.id)}
                className="mr-2"
              />
              {f.name}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}


// ---------------- Station Tabs ----------------
function StationTabs({
  selectedStations,
  onChange,
}: {
  selectedStations: number[];
  onChange: (stations: number[]) => void;
}) {
  const stations = [1, 2, 3];
  const toggle = (n: number) => {
    if (selectedStations.includes(n)) onChange(selectedStations.filter(s => s !== n));
    else onChange([...selectedStations, n]);
  };

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {stations.map(s => (
        <button
          key={s}
          onClick={() => toggle(s)}
          className={`px-3 py-1 rounded border ${
            selectedStations.includes(s)
              ? "bg-blue-600 text-white border-blue-600"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
        >
          Station {s}
        </button>
      ))}
    </div>
  );
}

// ---------------- Main App ----------------
function App() {
  const [selectedStations, setSelectedStations] = useState<number[]>([1]);
  const [filterProduct, setFilterProduct] = useState("");
  const [filterFactories, setFilterFactories] = useState<number[]>([]);
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [filterShipping, setFilterShipping] = useState("");

  const filtered = useMemo(() => {
    return productions.filter(p => {
      if (selectedStations.length && !selectedStations.includes(p.station)) return false;
      if (filterProduct) {
        const prod = products.find(x => x.id === p.product_id);
        const matchId = p.product_id.includes(filterProduct);
        const matchName = prod?.name.toLowerCase().includes(filterProduct.toLowerCase());
        if (!(matchId || matchName)) return false;
      }
      if (filterFactories.length && !filterFactories.includes(p.factory_id)) return false;
      if (filterStatus && filterStatus !== "" && p.status !== filterStatus) return false;
      if (filterDate) {
        const d = new Date(p.start_time).toISOString().slice(0, 10);
        if (d !== filterDate) return false;
      }
      if (filterShipping && filterShipping !== "" && p.shipping_time !== filterShipping) return false;
      return true;
    });
  }, [selectedStations, filterProduct, filterFactories, filterStatus, filterDate, filterShipping]);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <h1 className="text-2xl font-semibold mb-4">Station Shipping Dashboard</h1>

      <StationTabs selectedStations={selectedStations} onChange={setSelectedStations} />

      {/* Filters */}
      <div className="bg-white p-4 rounded shadow my-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Product */}
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Product</label>
          <input
            placeholder="Product id or name..."
            value={filterProduct}
            onChange={e => setFilterProduct(e.target.value)}
            className="border px-3 py-2 rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        {/* Factory */}
        <FactoryDropdown selectedFactories={filterFactories} onChange={setFilterFactories} />

        {/* Status */}
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Status</label>
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="border px-3 py-2 rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
          >
            <option value="">All Status</option>
            <option value="init">init</option>
            <option value="processing">processing</option>
            <option value="finished">finished</option>
          </select>
        </div>

        {/* Date */}
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Date</label>
          <input
            type="date"
            value={filterDate}
            onChange={e => setFilterDate(e.target.value)}
            className="border px-3 py-2 rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        {/* Shipping Time */}
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Shipping Time</label>
          <select
            value={filterShipping}
            onChange={e => setFilterShipping(e.target.value)}
            className="border px-3 py-2 rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
          >
            <option value="">All Shipping time</option>
            <option value="14:00:00">14:00</option>
            <option value="17:00:00">17:00</option>
          </select>
        </div>
      </div>

      <StationView productions={filtered} allProducts={products} />
    </div>
  );
}

export default App;
