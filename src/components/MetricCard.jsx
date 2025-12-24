function MetricCard({ label, value, change, type }) {
  return (
    <div className="metric-card">
      <p className="metric-label">{label}</p>
      <h3 className="metric-value">{value}</h3>
      <span className={`metric-change ${type}`}>{change}</span>
    </div>
  );
}

export default MetricCard;
