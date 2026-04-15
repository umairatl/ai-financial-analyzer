import {
  Pie,
  PieChart,
  ResponsiveContainer,
  Cell,
  Tooltip,
} from "recharts";
import { DEMO_DATA } from "../data/dummyData";
import { CATEGORY_COLORS } from "../data/categories";
import { CategoryName } from "../type/categories";
import {
  aggregateByCategory,
  calculateTotalAmount,
  formatRM,
  getTopCategory,
} from "../utils/dataUtils";

const Overview = () => {
  const aggregatedData = aggregateByCategory(DEMO_DATA);
  const totalAmount = calculateTotalAmount(DEMO_DATA);
  const totalTransactions = DEMO_DATA.length;
  const topCategory = getTopCategory(aggregatedData);

  function ChartSummary() {
    return (
      <>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={aggregatedData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              innerRadius={50}
              paddingAngle={1}
              stroke="none"
              dataKey="amount"
              nameKey="category"
            >
              {aggregatedData.map((entry, i) => (
                <Cell
                  key={i}
                  fill={
                    CATEGORY_COLORS[entry.category as CategoryName] || "#666"
                  }
                />
              ))}
            </Pie>
            {/* <Tooltip /> */}

            <Tooltip
              formatter={(val) => formatRM(Number(val))}
              contentStyle={{
                background: "#21262D",
                border: "1px solid #30363D",
                borderRadius: 8,
                color: "#E6EDF3",
                fontSize: 13,
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
          {aggregatedData.map((c, i) => (
            <div
              key={i}
              className="flex items-center gap-2 bg-[#0D1117] border border-[#21262D] rounded-lg px-3 py-2"
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 2,
                  background: CATEGORY_COLORS[c.category as CategoryName] || "#666",
                  flexShrink: 0,
                }}
              />
              <span className="text-[11px] text-[#C9D1D9] truncate flex-1">{c.category}</span>
              <span className="text-[11px] font-semibold text-[#8B949E]">
                {((c.amount / totalAmount) * 100).toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 py-6">
        <div className="p-4 border border-[#21262D] rounded-lg bg-[#0D1117]">
          <p className="text-xs font-semibold mb-2 text-[#8B949E] tracking-widest uppercase">
            Total Spent
          </p>
          <p className="text-xl font-bold text-[#E6EDF3]">
            {formatRM(totalAmount)}
          </p>
        </div>
        <div className="p-4 border border-[#21262D] rounded-lg bg-[#0D1117]">
          <p className="text-xs font-semibold mb-2 text-[#8B949E] tracking-widest uppercase">
            Total Transactions
          </p>
          <p className="text-xl font-bold text-[#E6EDF3]">
            {totalTransactions}
          </p>
        </div>
        <div className="p-4 border border-[#21262D] rounded-lg bg-[#0D1117]">
          <p className="text-xs font-semibold mb-2 text-[#8B949E] tracking-widest uppercase">
            Avg / Transaction
          </p>
          <p className="text-xl font-bold text-[#E6EDF3]">
            {formatRM(totalAmount / 45)}
          </p>
        </div>
        <div className="p-4 border border-[#21262D] rounded-lg bg-[#0D1117]">
          <p className="text-xs font-semibold mb-2 text-[#8B949E] tracking-widest uppercase">
            Top Category
          </p>
          <p className="text-xl font-bold text-[#E6EDF3]">{topCategory}</p>
        </div>
      </div>

      <div className="p-4 border border-[#21262D] rounded-lg bg-[#0D1117]">
        <h2 className="text-l font-bold mb-4 text-blue-400">Chart Summary</h2>
        <ChartSummary />
      </div>
    </>
  );
};
export default Overview;
