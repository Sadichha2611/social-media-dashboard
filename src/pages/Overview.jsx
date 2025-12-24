import EngagementChart from "../components/EngagementChart";
import PlatformChart from "../components/PlatformChart";
import MetricCard from "../components/MetricCard";
import "../styles/dashboard.css";
import { useEffect, useState } from "react";
import MetricSkeleton from "../components/MetricSkeleton";

function Overview() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <h2 className="section-title">Overview</h2>

      <div className="metrics-grid">
        {loading ? (
          <>
            <MetricSkeleton />
            <MetricSkeleton />
            <MetricSkeleton />
            <MetricSkeleton />
          </>
        ) : (
          <>
            <MetricCard
              label="Total Followers"
              value="128,450"
              change="+8.2%"
              type="positive"
            />
            <MetricCard
              label="Engagement"
              value="54,320"
              change="+4.6%"
              type="positive"
            />
            <MetricCard
              label="Impressions"
              value="1.2M"
              change="-1.3%"
              type="negative"
            />
            <MetricCard
              label="Growth Rate"
              value="6.9%"
              change="+0.8%"
              type="positive"
            />
          </>
        )}
      </div>

      {!loading && (
        <>
          <h2 className="section-title">Analytics Overview</h2>

          <div className="charts-grid">
            <div className="chart-card">
              <h4>Engagement Over Time</h4>
              <EngagementChart />
            </div>

            <div className="chart-card">
              <h4>Platform Comparison</h4>
              <PlatformChart />
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default Overview;
