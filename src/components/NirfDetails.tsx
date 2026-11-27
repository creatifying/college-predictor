"use client";
import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { NIRF_DATA } from "@/lib/nirf-data";

const NirfDetails = ({ instituteCode, isMobile }: { instituteCode: number; isMobile?: boolean }) => {
  const info = NIRF_DATA[instituteCode];
  
  // Filter placements for B.Tech (4 years) and Integrated Dual (5 years)
  const relevantPlacements = info?.placements ? info.placements.filter(p => p.program_duration === 4 || p.program_duration === 5) : [];
  const displayPlacements = relevantPlacements.length > 0 ? relevantPlacements : (info?.placements || []);
  const hasPlacements = displayPlacements.length > 0;

  const [activeTab, setActiveTab] = useState<"rankings" | "placements">(
    hasPlacements ? "placements" : "rankings"
  );

  useEffect(() => {
    if (info) {
      const hasPlac = (info.placements || []).some(p => p.program_duration === 4 || p.program_duration === 5) || (info.placements || []).length > 0;
      setActiveTab(hasPlac ? "placements" : "rankings");
    }
  }, [instituteCode, info]);

  if (!info) return null;

  // Group placements by duration so we can show tabs or grouped cards
  const placementsByDuration = displayPlacements.reduce((acc, curr) => {
    const durKey = curr.program_duration === 4 ? "UG 4-Year (B.Tech)" : curr.program_duration === 5 ? "UG 5-Year (Integrated/Dual)" : `UG ${curr.program_duration}-Year`;
    if (!acc[durKey]) acc[durKey] = [];
    acc[durKey].push(curr);
    return acc;
  }, {} as Record<string, typeof displayPlacements>);

  const chartData = displayPlacements.reduce((acc, curr) => {
    const existing = acc.find(item => item.year === curr.placement_year);
    const salaryLPA = curr.median_salary_num / 100000;
    if (existing) {
      if (salaryLPA > existing.salary) {
        existing.salary = salaryLPA;
        existing.display = curr.median_salary;
      }
    } else {
      acc.push({
        year: curr.placement_year,
        salary: salaryLPA,
        display: curr.median_salary,
        label: `${curr.placement_year}`
      });
    }
    return acc;
  }, [] as Array<{ year: string; salary: number; display: string; label: string }>).sort((a, b) => a.year.localeCompare(b.year));

  // Calculate salary growth if we have at least 2 data points
  const latestSalary = chartData[chartData.length - 1];
  const oldestSalary = chartData[0];
  const showGrowth = chartData.length >= 2 && latestSalary && oldestSalary && oldestSalary.salary > 0;
  const growthPercent = showGrowth ? (((latestSalary.salary - oldestSalary.salary) / oldestSalary.salary) * 100).toFixed(0) : "0";

  return (
    <div style={{
      marginTop: "16px",
      marginBottom: "20px",
      padding: isMobile ? "12px" : "20px",
      background: "#ffffff",
      border: "1px solid var(--color-border)",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.02)"
    }} className="animate-fade-in">
      {/* Header */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--color-border)", paddingBottom: "12px", marginBottom: "16px", gap: "10px" }}>
        <h4 style={{ fontSize: isMobile ? "0.875rem" : "1rem", fontWeight: 800, color: "var(--color-primary)", margin: 0, display: "flex", alignItems: "center", gap: "8px" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path></svg>
          NIRF Verified Rankings & Placements
        </h4>
        <span style={{ fontSize: "0.75rem", color: "var(--color-muted-foreground)", fontWeight: 500 }}>
          {info.city}, {info.state}
        </span>
      </div>

      {/* Tabs Selector */}
      <div style={{ display: "flex", borderBottom: "1px solid #e2e8f0", marginBottom: "16px" }}>
        <button
          onClick={() => setActiveTab("rankings")}
          style={{
            padding: "8px 16px",
            background: "none",
            border: "none",
            borderBottom: activeTab === "rankings" ? "2px solid var(--color-primary)" : "none",
            color: activeTab === "rankings" ? "var(--color-primary)" : "var(--color-muted-foreground)",
            fontWeight: 700,
            fontSize: "0.8125rem",
            cursor: "pointer",
            transition: "all 0.2s ease"
          }}
        >
          Rankings History
        </button>
        {hasPlacements && (
          <button
            onClick={() => setActiveTab("placements")}
            style={{
              padding: "8px 16px",
              background: "none",
              border: "none",
              borderBottom: activeTab === "placements" ? "2px solid var(--color-primary)" : "none",
              color: activeTab === "placements" ? "var(--color-primary)" : "var(--color-muted-foreground)",
              fontWeight: 700,
              fontSize: "0.8125rem",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
          >
            Placements & Salaries
          </button>
        )}
      </div>

      {activeTab === "rankings" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }} className="animate-fade-in">
          <div style={{ fontSize: "0.8125rem", color: "var(--color-muted-foreground)", fontWeight: 500 }}>
            Historical overall NIRF rankings of the college. Click any card to inspect the official submitted PDF reports.
          </div>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)", gap: "12px" }}>
            {info.rankings.map((r) => (
              <a
                key={r.year}
                href={r.pdf_url}
                target="_blank"
                rel="noopener noreferrer"
                title="View Official NIRF Submission PDF"
                style={{
                  padding: "16px 12px",
                  background: "#f8f9fa",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                  cursor: "pointer",
                }}
                className="cp-card-hover"
              >
                <span style={{ fontSize: "0.75rem", color: "var(--color-muted-foreground)", fontWeight: 600 }}>{r.year} Report</span>
                <span style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--color-foreground)", marginTop: "6px" }}>Rank #{r.rank}</span>
                <span style={{ fontSize: "0.6875rem", color: "var(--color-primary)", marginTop: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                  Verify PDF ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      )}

      {activeTab === "placements" && hasPlacements && (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }} className="animate-fade-in">
          {/* Chart & Highlights */}
          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: "20px", alignItems: "stretch" }}>
            {/* Highlights cards */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "12px" }}>
              <div style={{ padding: "14px", background: "rgba(26, 115, 232, 0.03)", border: "1px solid rgba(26, 115, 232, 0.08)", borderRadius: "8px" }}>
                <span style={{ fontSize: "0.6875rem", color: "var(--color-muted-foreground)", fontWeight: 600, textTransform: "uppercase" }}>Latest Median Salary</span>
                <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--color-foreground)", marginTop: "4px" }}>
                  ₹{latestSalary?.display.replace("Lakhs", "LPA")}
                </div>
                <span style={{ fontSize: "0.6875rem", color: "var(--color-muted-foreground)", display: "block", marginTop: "2px" }}>
                  Batch: {latestSalary?.year}
                </span>
              </div>
              <div style={{ padding: "14px", background: "rgba(16, 185, 129, 0.03)", border: "1px solid rgba(16, 185, 129, 0.08)", borderRadius: "8px" }}>
                <span style={{ fontSize: "0.6875rem", color: "var(--color-muted-foreground)", fontWeight: 600, textTransform: "uppercase" }}>Salary Growth</span>
                <div style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-foreground)", marginTop: "4px" }}>
                  ₹{oldestSalary?.display.replace("Lakhs", "LPA")} → ₹{latestSalary?.display.replace("Lakhs", "LPA")}
                </div>
                {showGrowth && (
                  <span style={{ fontSize: "0.6875rem", color: "var(--color-high)", display: "block", marginTop: "2px", fontWeight: 600 }}>
                    ({growthPercent}% growth over {chartData.length - 1} years)
                  </span>
                )}
              </div>
            </div>

            {/* Chart */}
            {chartData.length > 0 && (
              <div style={{ flex: 1.8, minWidth: 0, padding: "16px", border: "1px solid var(--color-border)", borderRadius: "8px", background: "#f8f9fa" }}>
                <h5 style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-secondary-foreground)", marginBottom: "8px", textAlign: "center" }}>
                  Median Salary Trend (LPA)
                </h5>
                <div style={{ width: "100%", height: "140px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="year" style={{ fontSize: "0.6875rem", fontWeight: 600 }} />
                      <YAxis type="number" style={{ fontSize: "0.6875rem" }} unit="L" />
                      <Tooltip formatter={(value) => [`₹${Number(value).toFixed(1)} Lakhs`, "Median Salary"]} labelStyle={{ fontSize: "0.75rem", fontWeight: 700 }} contentStyle={{ fontSize: "0.75rem", borderRadius: "6px" }} />
                      <Bar dataKey="salary" fill="var(--color-primary)" radius={[4, 4, 0, 0]} barSize={28} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>

          {/* Table */}
          <div>
            <h5 style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--color-muted-foreground)", marginBottom: "8px" }}>
              Cohort Placement History
            </h5>
            <div style={{ overflowX: "auto", border: "1px solid var(--color-border)", borderRadius: "8px" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.75rem", minWidth: "500px" }}>
                <thead>
                  <tr style={{ background: "rgba(26, 115, 232, 0.03)", borderBottom: "1px solid var(--color-border)", textAlign: "left" }}>
                    <th style={{ padding: "10px 12px", fontWeight: 700 }}>Program</th>
                    <th style={{ padding: "10px 12px", fontWeight: 700 }}>Batch</th>
                    <th style={{ padding: "10px 12px", fontWeight: 700, textAlign: "center" }}>Graduated</th>
                    <th style={{ padding: "10px 12px", fontWeight: 700, textAlign: "center" }}>Placed</th>
                    <th style={{ padding: "10px 12px", fontWeight: 700, textAlign: "center" }}>Placement Rate</th>
                    <th style={{ padding: "10px 12px", fontWeight: 700, textAlign: "right" }}>Median Package</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(placementsByDuration).map(([durationLabel, records]) => (
                    records.map((r, rIdx) => {
                      const rate = r.total_graduated > 0 ? (r.placed_students / r.total_graduated * 100).toFixed(1) : "0.0";
                      return (
                        <tr key={`${durationLabel}-${rIdx}`} style={{ borderBottom: "1px solid #f1f3f4", transition: "background 0.2s" }} className="cp-table-row">
                          <td style={{ padding: "10px 12px", fontWeight: rIdx === 0 ? 600 : 400 }}>
                            {rIdx === 0 ? durationLabel : ""}
                          </td>
                          <td style={{ padding: "10px 12px", color: "var(--color-foreground)" }}>{r.placement_year}</td>
                          <td style={{ padding: "10px 12px", textAlign: "center", color: "var(--color-secondary-foreground)" }}>{r.total_graduated}</td>
                          <td style={{ padding: "10px 12px", textAlign: "center", color: "var(--color-secondary-foreground)" }}>{r.placed_students}</td>
                          <td style={{ padding: "10px 12px", textAlign: "center" }}>
                            <span style={{
                              padding: "2px 6px",
                              borderRadius: "4px",
                              backgroundColor: Number(rate) >= 80 ? "rgba(19, 115, 51, 0.08)" : Number(rate) >= 60 ? "rgba(176, 96, 0, 0.08)" : "rgba(197, 34, 31, 0.08)",
                              color: Number(rate) >= 80 ? "var(--color-high)" : Number(rate) >= 60 ? "var(--color-medium)" : "var(--color-low)",
                              fontWeight: 700
                            }}>
                              {rate}%
                            </span>
                          </td>
                          <td style={{ padding: "10px 12px", textAlign: "right", fontWeight: 700, color: "var(--color-foreground)" }}>
                            ₹{r.median_salary.replace("Lakhs", "LPA").trim()}
                          </td>
                        </tr>
                      );
                    })
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default NirfDetails;
