import PlatformCard from "../components/PlatformCard";
import "../styles/dashboard.css";

function Platforms() {
  return (
    <>
      <h2 className="section-title">Platforms</h2>

      <div className="platform-grid">
        <PlatformCard
          name="Instagram"
          followers="62,400"
          engagement="4.8%"
          variant="instagram"
        />
        <PlatformCard
          name="Twitter (X)"
          followers="38,120"
          engagement="3.2%"
          variant="twitter"
        />
        <PlatformCard
          name="LinkedIn"
          followers="27,930"
          engagement="5.1%"
          variant="linkedin"
        />
      </div>
    </>
  );
}

export default Platforms;
