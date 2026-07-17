"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import {
  Activity,
  BarChart3,
  Boxes,
  CalendarDays,
  Copy,
  DollarSign,
  Eye,
  FileDown,
  Gauge,
  Globe2,
  LayoutDashboard,
  ListChecks,
  Lock,
  PackagePlus,
  Pencil,
  Printer,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  ToggleLeft,
  ToggleRight,
  Trash2,
  Users
} from "lucide-react";
import {
  categories as baseCategories,
  customers,
  orders,
  products as baseProducts
} from "@/lib/data";
import type { Product } from "@/lib/data";
import { ThreeBottle } from "@/components/three-bottle";

const dateOptions = [
  "Today",
  "Yesterday",
  "Last 7 Days",
  "Last 30 Days",
  "This Month",
  "Last Month",
  "Custom"
];

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Boxes },
  { id: "categories", label: "Categories", icon: ListChecks },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "customers", label: "Customers", icon: Users },
  { id: "pixel", label: "Meta Pixel", icon: Settings },
  { id: "seo", label: "SEO", icon: Globe2 }
];

const baseChart = [
  { day: "Mon", revenue: 6200, orders: 31, visitors: 1400, conversion: 5.2 },
  { day: "Tue", revenue: 7800, orders: 43, visitors: 1680, conversion: 5.7 },
  { day: "Wed", revenue: 6900, orders: 39, visitors: 1540, conversion: 5.4 },
  { day: "Thu", revenue: 9400, orders: 57, visitors: 2210, conversion: 6.2 },
  { day: "Fri", revenue: 11200, orders: 68, visitors: 2580, conversion: 6.8 },
  { day: "Sat", revenue: 13800, orders: 74, visitors: 2930, conversion: 7.1 },
  { day: "Sun", revenue: 12100, orders: 69, visitors: 2660, conversion: 6.9 }
];

const trafficSources = [
  { source: "Instagram", value: 38 },
  { source: "Google", value: 29 },
  { source: "Direct", value: 19 },
  { source: "TikTok", value: 14 }
];

const metricIcons = [
  ShoppingCart,
  DollarSign,
  Boxes,
  ListChecks,
  Eye,
  CalendarDays,
  BarChart3,
  Gauge,
  RefreshCw,
  Users,
  Activity,
  Globe2
];

export function AdminDashboard() {
  const [unlocked, setUnlocked] = useState(false);
  const [dateRange, setDateRange] = useState(dateOptions[2]);
  const [activeTab, setActiveTab] = useState("overview");
  const [products, setProducts] = useState<Product[]>(baseProducts);
  const [categories, setCategories] = useState(baseCategories);
  const [categoryDraft, setCategoryDraft] = useState("Private Blend");
  const [search, setSearch] = useState("");
  const [pixelId, setPixelId] = useState("123456789012345");
  const [pixelConnected, setPixelConnected] = useState(true);
  const [liveSeed, setLiveSeed] = useState(0);
  const [formName, setFormName] = useState("Midnight Iris Trial");

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLiveSeed((value) => (value + 1) % 1000);
    }, 2500);

    return () => window.clearInterval(interval);
  }, []);

  const multiplier = useMemo(() => {
    const index = dateOptions.indexOf(dateRange);
    return index < 0 ? 1 : [0.22, 0.18, 1, 3.4, 4.1, 3.8, 2.2][index];
  }, [dateRange]);

  const metrics = useMemo(
    () => [
      ["Total Orders", Math.round(381 * multiplier).toLocaleString()],
      ["Total Revenue", `$${Math.round(68240 * multiplier).toLocaleString()}`],
      ["Total Products", products.length.toString()],
      ["Total Categories", categories.length.toString()],
      ["Active Visitors Right Now", `${218 + liveSeed}`],
      ["Daily Visitors", Math.round(2840 * multiplier).toLocaleString()],
      ["Weekly Visitors", Math.round(18520 * multiplier).toLocaleString()],
      ["Monthly Visitors", Math.round(82100 * multiplier).toLocaleString()],
      ["Total Impressions", Math.round(248000 * multiplier).toLocaleString()],
      ["Conversion Rate", `${(6.4 + liveSeed / 1000).toFixed(1)}%`],
      ["Returning Customers", Math.round(920 * multiplier).toLocaleString()],
      ["New Customers", Math.round(610 * multiplier).toLocaleString()]
    ],
    [categories.length, liveSeed, multiplier, products.length]
  );

  const chartData = useMemo(
    () =>
      baseChart.map((point, index) => ({
        ...point,
        revenue: Math.round(point.revenue * multiplier + liveSeed * 18 + index * 90),
        orders: Math.round(point.orders * multiplier + liveSeed / 8),
        visitors: Math.round(point.visitors * multiplier + liveSeed * 4),
        conversion: Number((point.conversion + liveSeed / 900).toFixed(1))
      })),
    [liveSeed, multiplier]
  );

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.category} ${product.sku}`.toLowerCase().includes(search.toLowerCase())
  );

  if (!unlocked) {
    return (
      <main className="admin-bg grid min-h-screen place-items-center px-6 pt-32 pb-6 text-white">
        <div className="glass-panel w-full max-w-md rounded-lg p-8">
          <div className="mb-7 grid grid-cols-[64px_1fr] items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-white text-black">
              <Lock />
            </div>
            <div className="h-24 overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]">
              <ThreeBottle dark />
            </div>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
            Secure Admin Dashboard
          </p>
          <h1 className="font-display mt-3 text-5xl">Your Scents Lab</h1>
          <form
            className="mt-8 space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              setUnlocked(true);
            }}
          >
            <label className="block">
              <span className="text-sm text-neutral-300">Email</span>
              <input
                type="email"
                required
                className="mt-2 h-12 w-full rounded-full border border-white/10 bg-white/10 px-4 outline-none focus:border-white"
              />
            </label>
            <label className="block">
              <span className="text-sm text-neutral-300">Password</span>
              <input
                type="password"
                required
                className="mt-2 h-12 w-full rounded-full border border-white/10 bg-white/10 px-4 outline-none focus:border-white"
              />
            </label>
            <button className="h-12 w-full rounded-full bg-white font-semibold text-black">
              Sign In
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-bg min-h-screen pt-28 text-white">
      <div className="grid min-h-[calc(100vh-7rem)] lg:grid-cols-[290px_1fr]">
        <aside className="border-b border-white/10 p-5 lg:border-b-0 lg:border-r">
          <div className="font-display text-2xl tracking-[0.12em]">YOUR SCENTS LAB</div>
          <nav className="mt-8 grid gap-2">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex h-12 items-center gap-3 rounded-lg px-4 text-left text-sm transition ${
                  activeTab === id
                    ? "bg-white text-black"
                    : "text-neutral-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </nav>
        </aside>

        <section className="luxury-scrollbar max-h-screen overflow-auto p-5 lg:p-8">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="grid gap-5 sm:grid-cols-[1fr_180px] sm:items-center">
              <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">
                Enterprise Command Center
              </p>
              <h1 className="font-display mt-2 text-5xl">Admin Dashboard</h1>
              </div>
              <div className="hidden h-32 overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] sm:block">
                <ThreeBottle dark />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {dateOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setDateRange(option)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold ${
                    dateRange === option
                      ? "bg-white text-black"
                      : "border border-white/10 text-neutral-300"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          {dateRange === "Custom" ? (
            <div className="mt-5 flex flex-wrap gap-3">
              <input type="date" className="h-11 rounded-full bg-white/10 px-4 outline-none" />
              <input type="date" className="h-11 rounded-full bg-white/10 px-4 outline-none" />
            </div>
          ) : null}

          {activeTab === "overview" ? (
            <Overview metrics={metrics} chartData={chartData} liveSeed={liveSeed} />
          ) : null}

          {activeTab === "products" ? (
            <section className="mt-8">
              <AdminSectionTitle title="Product Management" />
              <div className="mt-5 grid gap-5 xl:grid-cols-[360px_1fr]">
                <div className="dark-card rounded-lg p-5">
                  <h3 className="font-display text-3xl">Add Product</h3>
                  <div className="mt-5 space-y-3">
                    <input
                      value={formName}
                      onChange={(event) => setFormName(event.target.value)}
                      className="h-11 w-full rounded-full bg-white/10 px-4 outline-none"
                      placeholder="Product Name"
                    />
                    {[
                      "Description",
                      "Price",
                      "Discount Price",
                      "Stock Quantity",
                      "SKU",
                      "Tags",
                      "Images",
                      "Video",
                      "Fragrance Notes"
                    ].map((field) => (
                      <input
                        key={field}
                        className="h-11 w-full rounded-full bg-white/10 px-4 outline-none"
                        placeholder={field}
                      />
                    ))}
                    <select className="h-11 w-full rounded-full bg-white/10 px-4 outline-none">
                      {categories.map((category) => (
                        <option key={category} className="text-black">
                          {category}
                        </option>
                      ))}
                    </select>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-3 text-sm">
                        <input type="checkbox" />
                        Featured
                      </label>
                      <select className="rounded-full bg-white/10 px-4 text-sm outline-none">
                        <option className="text-black">Unisex</option>
                        <option className="text-black">Men</option>
                        <option className="text-black">Women</option>
                      </select>
                    </div>
                    <button
                      onClick={() =>
                        setProducts((current) => [
                          {
                            ...baseProducts[0],
                            id: `ysl-${Date.now()}`,
                            slug: formName.toLowerCase().replaceAll(" ", "-"),
                            name: formName,
                            sku: `YSL-${Date.now().toString().slice(-4)}`
                          },
                          ...current
                        ])
                      }
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-black"
                    >
                      <PackagePlus size={17} />
                      Add Product
                    </button>
                  </div>
                </div>
                <div className="dark-card rounded-lg p-5">
                  <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <label className="flex h-11 items-center gap-3 rounded-full bg-white/10 px-4 text-sm">
                      <Search size={17} />
                      <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        className="bg-transparent outline-none"
                        placeholder="Search products"
                      />
                    </label>
                    <button className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-4 text-sm text-black">
                      <FileDown size={17} />
                      Export
                    </button>
                  </div>
                  <div className="overflow-auto">
                    <table className="w-full min-w-[760px] text-left text-sm">
                      <thead className="text-neutral-500">
                        <tr>
                          <th className="py-3">Product</th>
                          <th>SKU</th>
                          <th>Category</th>
                          <th>Price</th>
                          <th>Stock</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.map((product) => (
                          <tr key={product.id} className="border-t border-white/10">
                            <td className="py-4">{product.name}</td>
                            <td>{product.sku}</td>
                            <td>{product.category}</td>
                            <td>${product.discountPrice ?? product.price}</td>
                            <td>{product.stock}</td>
                            <td>
                              <button
                                onClick={() =>
                                  setProducts((current) =>
                                    current.map((item) =>
                                      item.id === product.id
                                        ? { ...item, enabled: !item.enabled }
                                        : item
                                    )
                                  )
                                }
                                className="inline-flex items-center gap-2"
                              >
                                {product.enabled ? <ToggleRight /> : <ToggleLeft />}
                                {product.enabled ? "Enabled" : "Disabled"}
                              </button>
                            </td>
                            <td>
                              <div className="flex gap-2">
                                <IconButton label="Edit">
                                  <Pencil size={16} />
                                </IconButton>
                                <IconButton
                                  label="Duplicate"
                                  onClick={() =>
                                    setProducts((current) => [
                                      {
                                        ...product,
                                        id: `${product.id}-copy-${Date.now()}`,
                                        sku: `${product.sku}-COPY`,
                                        slug: `${product.slug}-copy`,
                                        name: `${product.name} Copy`
                                      },
                                      ...current
                                    ])
                                  }
                                >
                                  <Copy size={16} />
                                </IconButton>
                                <IconButton
                                  label="Delete"
                                  onClick={() =>
                                    setProducts((current) =>
                                      current.filter((item) => item.id !== product.id)
                                    )
                                  }
                                >
                                  <Trash2 size={16} />
                                </IconButton>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>
          ) : null}

          {activeTab === "categories" ? (
            <section className="mt-8">
              <AdminSectionTitle title="Category Management" />
              <div className="mt-5 dark-card rounded-lg p-5">
                <div className="flex flex-col gap-3 md:flex-row">
                  <input
                    value={categoryDraft}
                    onChange={(event) => setCategoryDraft(event.target.value)}
                    className="h-11 flex-1 rounded-full bg-white/10 px-4 outline-none"
                  />
                  <button
                    onClick={() =>
                      setCategories((current) =>
                        current.includes(categoryDraft) ? current : [...current, categoryDraft]
                      )
                    }
                    className="h-11 rounded-full bg-white px-5 text-black"
                  >
                    Create Category
                  </button>
                </div>
                <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                  {categories.map((category) => (
                    <div key={category} className="rounded-lg border border-white/10 p-4">
                      <p>{category}</p>
                      <div className="mt-4 flex gap-2">
                        <IconButton label="Edit">
                          <Pencil size={16} />
                        </IconButton>
                        <IconButton
                          label="Delete"
                          onClick={() =>
                            setCategories((current) => current.filter((item) => item !== category))
                          }
                        >
                          <Trash2 size={16} />
                        </IconButton>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : null}

          {activeTab === "orders" ? (
            <section className="mt-8">
              <AdminSectionTitle title="Order Management" />
              <DataTable
                headers={["Order", "Customer", "Total", "Status", "Channel", "Actions"]}
                rows={orders.map((order) => [
                  order.id,
                  order.customer,
                  `$${order.total}`,
                  order.status,
                  order.channel,
                  <div key={order.id} className="flex gap-2">
                    <IconButton label="Print Invoice">
                      <Printer size={16} />
                    </IconButton>
                    <IconButton label="Refund">
                      <RefreshCw size={16} />
                    </IconButton>
                    <IconButton label="Cancel">
                      <Trash2 size={16} />
                    </IconButton>
                  </div>
                ])}
              />
            </section>
          ) : null}

          {activeTab === "customers" ? (
            <section className="mt-8">
              <AdminSectionTitle title="Customer Management" />
              <DataTable
                headers={["Customer", "Email", "Orders", "Spent", "Segment", "Analytics"]}
                rows={customers.map((customer) => [
                  customer.name,
                  customer.email,
                  customer.orders,
                  `$${customer.spent}`,
                  customer.segment,
                  <IconButton key={customer.email} label="View Purchase History">
                    <Eye size={16} />
                  </IconButton>
                ])}
              />
            </section>
          ) : null}

          {activeTab === "pixel" ? (
            <section className="mt-8">
              <AdminSectionTitle title="Meta Pixel Settings" />
              <div className="mt-5 grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
                <div className="dark-card rounded-lg p-5">
                  <label className="block">
                    <span className="text-sm text-neutral-400">Pixel ID</span>
                    <input
                      value={pixelId}
                      onChange={(event) => setPixelId(event.target.value)}
                      className="mt-2 h-11 w-full rounded-full bg-white/10 px-4 outline-none"
                    />
                  </label>
                  <button
                    onClick={() => setPixelConnected((value) => !value)}
                    className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm text-black"
                  >
                    <ShieldCheck size={17} />
                    {pixelConnected ? "Connected" : "Connect Existing Pixel"}
                  </button>
                </div>
                <div className="dark-card rounded-lg p-5">
                  <h3 className="font-display text-3xl">Tracked Events</h3>
                  <div className="mt-5 grid gap-3 md:grid-cols-3">
                    {[
                      "Page View",
                      "Add To Cart",
                      "Initiate Checkout",
                      "Purchase",
                      "View Content",
                      "Lead"
                    ].map((eventName) => (
                      <label
                        key={eventName}
                        className="flex items-center gap-3 rounded-lg border border-white/10 p-4 text-sm"
                      >
                        <input type="checkbox" defaultChecked />
                        {eventName}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          ) : null}

          {activeTab === "seo" ? (
            <section className="mt-8">
              <AdminSectionTitle title="SEO Controls" />
              <div className="mt-5 grid gap-5 xl:grid-cols-2">
                {[
                  "Meta Title",
                  "Meta Description",
                  "Keywords",
                  "Open Graph Data",
                  "Schema Markup"
                ].map((field) => (
                  <label key={field} className="dark-card rounded-lg p-5">
                    <span className="text-sm text-neutral-400">{field}</span>
                    <textarea className="mt-3 min-h-28 w-full rounded-lg bg-white/10 p-4 outline-none" />
                  </label>
                ))}
              </div>
            </section>
          ) : null}
        </section>
      </div>
    </main>
  );
}

function Overview({
  metrics,
  chartData,
  liveSeed
}: {
  metrics: string[][];
  chartData: Array<{
    day: string;
    revenue: number;
    orders: number;
    visitors: number;
    conversion: number;
  }>;
  liveSeed: number;
}) {
  return (
    <section className="mt-8">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map(([label, value], index) => {
          const Icon = metricIcons[index] ?? Gauge;
          return (
            <div key={label} className="dark-card rounded-lg p-5 transition hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.22em] text-neutral-500">{label}</p>
                <Icon size={18} />
              </div>
              <p className="mt-5 text-3xl font-semibold">{value}</p>
            </div>
          );
        })}
      </div>
      <div className="mt-8 grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <ChartCard title="Revenue Chart">
          <ResponsiveContainer width="100%" height={310}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity={0.7} />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity={0.03} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
              <XAxis dataKey="day" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip contentStyle={{ background: "#111", border: "1px solid #333" }} />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#fff"
                fill="url(#revenueFill)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Orders Chart">
          <ResponsiveContainer width="100%" height={310}>
            <BarChart data={chartData}>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
              <XAxis dataKey="day" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip contentStyle={{ background: "#111", border: "1px solid #333" }} />
              <Bar dataKey="orders" fill="#ffffff" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-3">
        <ChartCard title="Visitors Chart">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={chartData}>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
              <XAxis dataKey="day" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip contentStyle={{ background: "#111", border: "1px solid #333" }} />
              <Line type="monotone" dataKey="visitors" stroke="#fff" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Conversion Chart">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={chartData}>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
              <XAxis dataKey="day" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip contentStyle={{ background: "#111", border: "1px solid #333" }} />
              <Line type="monotone" dataKey="conversion" stroke="#fff" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <div className="dark-card rounded-lg p-5">
          <h3 className="font-display text-3xl">Real-Time Analytics</h3>
          <div className="mt-5 grid gap-3">
            {[
              ["Current Online Visitors", 218 + liveSeed],
              ["Live User Activity", `${42 + (liveSeed % 9)} actions/min`],
              ["Live Orders", 8 + (liveSeed % 4)],
              ["Live Sales Counter", `$${(1840 + liveSeed * 12).toLocaleString()}`],
              ["Real-Time Revenue", `$${(9820 + liveSeed * 35).toLocaleString()}`],
              ["Visitor Locations", "US, UAE, PK, UK"]
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between rounded-lg bg-white/5 p-3 text-sm">
                <span className="text-neutral-400">{label}</span>
                <span>{value}</span>
              </div>
            ))}
          </div>
          <div className="mt-5">
            <p className="mb-3 text-sm text-neutral-400">Traffic Sources</p>
            {trafficSources.map((source) => (
              <div key={source.source} className="mb-3">
                <div className="flex justify-between text-xs">
                  <span>{source.source}</span>
                  <span>{source.value}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-white/10">
                  <div
                    className="h-2 rounded-full bg-white"
                    style={{ width: `${source.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="dark-card rounded-lg p-5">
      <h3 className="font-display mb-5 text-3xl">{title}</h3>
      {children}
    </div>
  );
}

function AdminSectionTitle({ title }: { title: string }) {
  return <h2 className="font-display text-4xl">{title}</h2>;
}

function IconButton({
  label,
  children,
  onClick
}: {
  label: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="grid h-9 w-9 place-items-center rounded-full border border-white/10 hover:bg-white hover:text-black"
      aria-label={label}
      title={label}
    >
      {children}
    </button>
  );
}

function DataTable({
  headers,
  rows
}: {
  headers: string[];
  rows: Array<Array<React.ReactNode>>;
}) {
  return (
    <div className="mt-5 dark-card overflow-auto rounded-lg p-5">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="text-neutral-500">
          <tr>
            {headers.map((header) => (
              <th key={header} className="py-3">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-white/10">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="py-4">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
