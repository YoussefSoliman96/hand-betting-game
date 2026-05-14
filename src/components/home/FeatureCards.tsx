import FeatureCard from "./FeatureCard";
import { FEATURE_CARDS } from "./constants";

export default function FeatureCards() {
  return (
    <div className="grid md:grid-cols-3 gap-6 mb-16">
      {FEATURE_CARDS.map((card) => (
        <FeatureCard
          key={card.id}
          icon={card.icon}
          iconColor={card.iconColor}
          title={card.title}
          description={card.description}
          delay={card.delay}
        />
      ))}
    </div>
  );
}
