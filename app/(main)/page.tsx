import AiTravelHero from "./components/ai-travel-hero";
import AiTravelFeatures from "./components/ai-travel-features";
import PopularTravel from "./components/popular-travel";

export default function Home() {
  return (
    <div className="flex w-full flex-col items-center">
      <AiTravelHero />
      <AiTravelFeatures />
      <PopularTravel />
    </div>
  );
}
