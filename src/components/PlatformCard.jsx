function PlatformCard({ name, followers, engagement, variant }) {
  return (
    <div className={`platform-card ${variant}`}>
      <h3>{name}</h3>

      <p className="platform-stat">
        Followers: <span>{followers}</span>
      </p>

      <p className="platform-stat">
        Engagement: <span>{engagement}</span>
      </p>
    </div>
  );
}

export default PlatformCard;
