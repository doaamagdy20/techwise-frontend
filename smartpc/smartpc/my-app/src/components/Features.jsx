import React from "react";
import "../styles/features.css";

const Features = () => {
  const features = [
    {
      icon: "💻",
      title: "Recommendation Device",
      description:
        "Get AI-powered recommendations for new systems based on your needs and budget.",
    },
    {
      icon: "📊",
      title: "Used Device Evaluation",
      description:
        "Evaluate the fair market value of used hardware with our advanced pricing model.",
    },
    {
      icon: "⚡",
      title: "Upgrade Suggestions",
      description:
        "Discover smart upgrades that give you the best performance boost for your money.",
    },
    {
      icon: "🔄",
      title: "Compare Devices",
      description:
        "Side-by-side comparison of different computers and specifications.",
    },
    {
      icon: "📈",
      title: "Performance analysis",
      description:
        "Benchmark each component and let our AI analyze the best performance levels for your specs.",
    },
    {
      icon: "🤖",
      title: "AI-Real AI",
      description:
        "Powered by advanced AI to provide accurate recommendations and realistic selling prices.",
    },
  ];

  return (
    <section className="features-section">
      <div className="features-container">
        <h2 className="features-title">Main Features</h2>
        <p className="features-subtitle">
          Everything you need to make smart computer decisions in one platform
        </p>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <button className="feature-btn">See more →</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
