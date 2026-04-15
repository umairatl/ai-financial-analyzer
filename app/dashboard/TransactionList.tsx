import { DEMO_DATA } from "../data/dummyData";
import { CATEGORY_COLORS } from "../data/categories";
import { CategoryName } from "../type/categories";
import { getTop5Merchants, formatRM } from "../utils/dataUtils";

const Breakdown = () => {
  const transactions = DEMO_DATA;
  const topMerchants = getTop5Merchants(DEMO_DATA);

  return (
    <>
      <div className="flex flex-col md:flex-row gap-4 py-6">
        <div className="w-full md:w-1/2 p-4 border border-[#21262D] rounded-lg bg-[#0D1117]">
          <h2 className="text-l font-bold mb-4 text-blue-400">
            Transaction List
          </h2>
          <div className="scrollbar-hide" style={{ maxHeight: 400, overflowY: "auto" }}>
            {transactions.map((t, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 0",
                  borderBottom:
                    i < transactions.length - 1 ? "1px solid #1C2128" : "none",
                  gap: 8,
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 13,
                      color: "#C9D1D9",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {t.description}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#8B949E",
                      marginTop: 2,
                      display: "flex",
                      gap: 8,
                    }}
                  >
                    <span>{t.date}</span>
                    <span
                      style={{
                        background:
                          (CATEGORY_COLORS[t.category as CategoryName] || "#666") + "22",
                        color: CATEGORY_COLORS[t.category as CategoryName] || "#888",
                        padding: "0 6px",
                        borderRadius: 4,
                        fontSize: 10,
                        fontWeight: 600,
                      }}
                    >
                      {t.category}
                    </span>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#E6EDF3",
                    fontFamily: "'Space Mono', monospace",
                    flexShrink: 0,
                  }}
                >
                  {formatRM(t.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full md:w-1/2 p-4 border border-[#21262D] rounded-lg bg-[#0D1117]">
          <h2 className="text-l font-bold mb-4 text-blue-400">
            Top 10 Merchants
          </h2>
          <div className="scrollbar-hide" style={{ maxHeight: 400, overflowY: "auto" }}>
            <h3
              style={{
                margin: "0 0 14px",
                fontSize: 15,
                fontWeight: 600,
                color: "#C9D1D9",
              }}
            >
              Top Merchants
            </h3>
            {topMerchants.map(({ description, amount }, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 0",
                  borderBottom: "1px solid #21262D",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span
                    style={{
                      background: "#21262D",
                      color: "#8B949E",
                      width: 24,
                      height: 24,
                      borderRadius: 6,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 11,
                      fontWeight: 700,
                      fontFamily: "'Space Mono', monospace",
                    }}
                  >
                    {i + 1}
                  </span>
                  <span style={{ fontSize: 13, color: "#C9D1D9" }}>
                    {description}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#E8927C",
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  {formatRM(amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
export default Breakdown;
