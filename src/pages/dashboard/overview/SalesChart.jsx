import {
  LineChart,
  PieChart,
  Pie,
  Cell,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const salesData = [
  { month: "Jan", sales: 30 },
  { month: "Feb", sales: 45 },
  { month: "Mar", sales: 28 },
  { month: "Apr", sales: 60 },
  { month: "May", sales: 70 },
  { month: "Jun", sales: 90 },
];

const categoryData = [
  { name: "Necklaces", value: 35, color: "#0d9488" },
  { name: "Rings", value: 25, color: "#ec4899" },
  { name: "Earrings", value: 20, color: "#f59e0b" },
  { name: "Bracelets", value: 15, color: "#06b6d4" },
  { name: "Others", value: 5, color: "#10b981" },
];

export const SalesChart = () => {
  return (
    <div className="border lg:col-span-2 bg-white shadow-sm p-6 border-gray-100 rounded-xl">
      <h2 className="text-lg font-semibold mb-6 text-gray-800">
        Sales Overview
      </h2>

      <ResponsiveContainer width="100%" height="300">
        <LineChart data={salesData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#8884d8"
            strokeWidth={3}
            // fill="#8884d8"
            dot={{ fill: "#0d9488", r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export const CategoryChart = () => {
  return (
    <div className="bg-white shadow-sm p-6 border border-gray-100 rounded-xl">
      <h2 className="text-lg font-semibold mb-6 text-gray-800">
        Product Categories
      </h2>
      <ResponsiveContainer width="100%" height="300">
        <PieChart>
          <Pie
            data={categoryData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
          >
            {categoryData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-4 space-y-2">
        {categoryData.map((category, i) => {
          return (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="h-4 w-4 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <p className="text-gray-700">{category.name}</p>
              </div>
              <p className="text-gray-800 font-bold">{category.value}%</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
